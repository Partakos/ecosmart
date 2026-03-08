
-- Enum para níveis de acesso
CREATE TYPE public.app_role AS ENUM ('ADM', 'Gerente', 'Diretor');

-- Tabela de roles (seguindo padrão de segurança)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Função security definer para checar role
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Ecopontos
CREATE TABLE public.ecopontos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  endereco TEXT NOT NULL,
  bairro TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  capacidade_max_kg NUMERIC NOT NULL DEFAULT 5000,
  nivel_atual_kg NUMERIC NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Vazio' CHECK (status IN ('Vazio', 'Normal', 'Cheio')),
  tipo TEXT NOT NULL DEFAULT 'Reciclável',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.ecopontos ENABLE ROW LEVEL SECURITY;

-- Veiculos
CREATE TABLE public.veiculos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  placa TEXT NOT NULL UNIQUE,
  tipo TEXT NOT NULL DEFAULT 'Caminhão',
  status TEXT NOT NULL DEFAULT 'Disponível' CHECK (status IN ('Disponível', 'Em rota', 'Manutenção')),
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  motorista TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.veiculos ENABLE ROW LEVEL SECURITY;

-- Coletas
CREATE TABLE public.coletas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ecoponto_id UUID REFERENCES public.ecopontos(id) ON DELETE CASCADE NOT NULL,
  veiculo_id UUID REFERENCES public.veiculos(id) ON DELETE SET NULL,
  status_coleta TEXT NOT NULL DEFAULT 'Agendada' CHECK (status_coleta IN ('Agendada', 'Em andamento', 'Concluída', 'Cancelada')),
  data_agendada TIMESTAMPTZ,
  data_conclusao TIMESTAMPTZ,
  peso_coletado_kg NUMERIC,
  observacoes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.coletas ENABLE ROW LEVEL SECURITY;

-- Alertas
CREATE TABLE public.alertas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  localizacao TEXT,
  bairro TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  status_atendimento TEXT NOT NULL DEFAULT 'Pendente' CHECK (status_atendimento IN ('Pendente', 'Em atendimento', 'Resolvido')),
  prioridade TEXT NOT NULL DEFAULT 'Média' CHECK (prioridade IN ('Baixa', 'Média', 'Alta', 'Crítica')),
  foto_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.alertas ENABLE ROW LEVEL SECURITY;

-- Calculos de Entulho (público)
CREATE TABLE public.calculos_entulho (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  endereco TEXT NOT NULL,
  toneladas NUMERIC NOT NULL,
  numero_viagens INTEGER NOT NULL,
  taxa_total NUMERIC NOT NULL,
  solicitante_nome TEXT,
  solicitante_telefone TEXT,
  status TEXT NOT NULL DEFAULT 'Pendente' CHECK (status IN ('Pendente', 'Aprovado', 'Concluído')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.calculos_entulho ENABLE ROW LEVEL SECURITY;

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Triggers de updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_ecopontos_updated_at BEFORE UPDATE ON public.ecopontos FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_veiculos_updated_at BEFORE UPDATE ON public.veiculos FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_coletas_updated_at BEFORE UPDATE ON public.coletas FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_alertas_updated_at BEFORE UPDATE ON public.alertas FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Trigger para criar profile automaticamente no signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, nome, email)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'nome', NEW.email), NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS Policies

-- user_roles: users can read their own roles
CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
-- ADM can manage all roles
CREATE POLICY "ADM can manage roles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'ADM'));

-- profiles: users can read/update own profile
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
-- Authenticated users can view all profiles (for admin lists)
CREATE POLICY "Authenticated can view all profiles" ON public.profiles FOR SELECT TO authenticated USING (true);

-- ecopontos: all authenticated can read, ADM/Gerente can write
CREATE POLICY "Authenticated can view ecopontos" ON public.ecopontos FOR SELECT TO authenticated USING (true);
CREATE POLICY "ADM/Gerente can manage ecopontos" ON public.ecopontos FOR ALL TO authenticated USING (
  public.has_role(auth.uid(), 'ADM') OR public.has_role(auth.uid(), 'Gerente')
);

-- veiculos: all authenticated can read
CREATE POLICY "Authenticated can view veiculos" ON public.veiculos FOR SELECT TO authenticated USING (true);
CREATE POLICY "ADM/Gerente can manage veiculos" ON public.veiculos FOR ALL TO authenticated USING (
  public.has_role(auth.uid(), 'ADM') OR public.has_role(auth.uid(), 'Gerente')
);

-- coletas: all authenticated can read, ADM/Gerente can write
CREATE POLICY "Authenticated can view coletas" ON public.coletas FOR SELECT TO authenticated USING (true);
CREATE POLICY "ADM/Gerente can manage coletas" ON public.coletas FOR ALL TO authenticated USING (
  public.has_role(auth.uid(), 'ADM') OR public.has_role(auth.uid(), 'Gerente')
);

-- alertas: all authenticated can read, ADM/Gerente can write
CREATE POLICY "Authenticated can view alertas" ON public.alertas FOR SELECT TO authenticated USING (true);
CREATE POLICY "ADM/Gerente can manage alertas" ON public.alertas FOR ALL TO authenticated USING (
  public.has_role(auth.uid(), 'ADM') OR public.has_role(auth.uid(), 'Gerente')
);

-- calculos_entulho: público pode inserir, authenticated pode ler
CREATE POLICY "Anyone can insert calculos" ON public.calculos_entulho FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Authenticated can view calculos" ON public.calculos_entulho FOR SELECT TO authenticated USING (true);
CREATE POLICY "ADM/Gerente can manage calculos" ON public.calculos_entulho FOR ALL TO authenticated USING (
  public.has_role(auth.uid(), 'ADM') OR public.has_role(auth.uid(), 'Gerente')
);
