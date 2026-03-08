
-- Add profile fields
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS cpf text,
ADD COLUMN IF NOT EXISTS telefone text,
ADD COLUMN IF NOT EXISTS empresa text;

-- Allow inserting profiles (for trigger)
CREATE POLICY "Trigger can insert profiles" ON public.profiles FOR INSERT WITH CHECK (true);

-- Create agendamentos table
CREATE TABLE public.agendamentos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  tipo text NOT NULL, -- 'domiciliar', 'seletiva', 'especial', 'entulho'
  data_agendada date NOT NULL,
  endereco text NOT NULL,
  bairro text,
  telefone text,
  nome_solicitante text,
  cpf_solicitante text,
  empresa text,
  observacoes text,
  detalhes jsonb DEFAULT '{}',
  status text NOT NULL DEFAULT 'Agendado',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(data_agendada, tipo)
);

ALTER TABLE public.agendamentos ENABLE ROW LEVEL SECURITY;

-- Users can insert their own
CREATE POLICY "Users can insert own agendamentos" ON public.agendamentos
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- Users can view own
CREATE POLICY "Users can view own agendamentos" ON public.agendamentos
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- ADM/Gerente can view all
CREATE POLICY "ADM/Gerente can view all agendamentos" ON public.agendamentos
  FOR SELECT TO authenticated USING (
    has_role(auth.uid(), 'ADM'::app_role) OR has_role(auth.uid(), 'Gerente'::app_role)
  );

-- ADM/Gerente can manage all
CREATE POLICY "ADM/Gerente can manage agendamentos" ON public.agendamentos
  FOR ALL TO authenticated USING (
    has_role(auth.uid(), 'ADM'::app_role) OR has_role(auth.uid(), 'Gerente'::app_role)
  );

-- Anyone authenticated can check dates (for conflict checking)
CREATE POLICY "Authenticated can check dates" ON public.agendamentos
  FOR SELECT TO authenticated USING (true);

-- Trigger for updated_at
CREATE TRIGGER agendamentos_updated_at
  BEFORE UPDATE ON public.agendamentos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
