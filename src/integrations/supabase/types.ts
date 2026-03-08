export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      agendamentos: {
        Row: {
          bairro: string | null
          cpf_solicitante: string | null
          created_at: string
          data_agendada: string
          detalhes: Json | null
          empresa: string | null
          endereco: string
          id: string
          nome_solicitante: string | null
          observacoes: string | null
          status: string
          telefone: string | null
          tipo: string
          updated_at: string
          user_id: string
        }
        Insert: {
          bairro?: string | null
          cpf_solicitante?: string | null
          created_at?: string
          data_agendada: string
          detalhes?: Json | null
          empresa?: string | null
          endereco: string
          id?: string
          nome_solicitante?: string | null
          observacoes?: string | null
          status?: string
          telefone?: string | null
          tipo: string
          updated_at?: string
          user_id: string
        }
        Update: {
          bairro?: string | null
          cpf_solicitante?: string | null
          created_at?: string
          data_agendada?: string
          detalhes?: Json | null
          empresa?: string | null
          endereco?: string
          id?: string
          nome_solicitante?: string | null
          observacoes?: string | null
          status?: string
          telefone?: string | null
          tipo?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      alertas: {
        Row: {
          bairro: string | null
          created_at: string
          descricao: string
          foto_url: string | null
          id: string
          latitude: number | null
          localizacao: string | null
          longitude: number | null
          prioridade: string
          status_atendimento: string
          tipo: string
          updated_at: string
        }
        Insert: {
          bairro?: string | null
          created_at?: string
          descricao: string
          foto_url?: string | null
          id?: string
          latitude?: number | null
          localizacao?: string | null
          longitude?: number | null
          prioridade?: string
          status_atendimento?: string
          tipo: string
          updated_at?: string
        }
        Update: {
          bairro?: string | null
          created_at?: string
          descricao?: string
          foto_url?: string | null
          id?: string
          latitude?: number | null
          localizacao?: string | null
          longitude?: number | null
          prioridade?: string
          status_atendimento?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      calculos_entulho: {
        Row: {
          created_at: string
          endereco: string
          id: string
          numero_viagens: number
          solicitante_nome: string | null
          solicitante_telefone: string | null
          status: string
          taxa_total: number
          toneladas: number
        }
        Insert: {
          created_at?: string
          endereco: string
          id?: string
          numero_viagens: number
          solicitante_nome?: string | null
          solicitante_telefone?: string | null
          status?: string
          taxa_total: number
          toneladas: number
        }
        Update: {
          created_at?: string
          endereco?: string
          id?: string
          numero_viagens?: number
          solicitante_nome?: string | null
          solicitante_telefone?: string | null
          status?: string
          taxa_total?: number
          toneladas?: number
        }
        Relationships: []
      }
      coletas: {
        Row: {
          created_at: string
          data_agendada: string | null
          data_conclusao: string | null
          ecoponto_id: string
          id: string
          observacoes: string | null
          peso_coletado_kg: number | null
          status_coleta: string
          updated_at: string
          veiculo_id: string | null
        }
        Insert: {
          created_at?: string
          data_agendada?: string | null
          data_conclusao?: string | null
          ecoponto_id: string
          id?: string
          observacoes?: string | null
          peso_coletado_kg?: number | null
          status_coleta?: string
          updated_at?: string
          veiculo_id?: string | null
        }
        Update: {
          created_at?: string
          data_agendada?: string | null
          data_conclusao?: string | null
          ecoponto_id?: string
          id?: string
          observacoes?: string | null
          peso_coletado_kg?: number | null
          status_coleta?: string
          updated_at?: string
          veiculo_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coletas_ecoponto_id_fkey"
            columns: ["ecoponto_id"]
            isOneToOne: false
            referencedRelation: "ecopontos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coletas_veiculo_id_fkey"
            columns: ["veiculo_id"]
            isOneToOne: false
            referencedRelation: "veiculos"
            referencedColumns: ["id"]
          },
        ]
      }
      ecopontos: {
        Row: {
          bairro: string
          capacidade_max_kg: number
          created_at: string
          endereco: string
          id: string
          latitude: number | null
          longitude: number | null
          nivel_atual_kg: number
          nome: string
          status: string
          tipo: string
          updated_at: string
        }
        Insert: {
          bairro: string
          capacidade_max_kg?: number
          created_at?: string
          endereco: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          nivel_atual_kg?: number
          nome: string
          status?: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          bairro?: string
          capacidade_max_kg?: number
          created_at?: string
          endereco?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          nivel_atual_kg?: number
          nome?: string
          status?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          cpf: string | null
          created_at: string
          email: string
          empresa: string | null
          id: string
          nome: string
          telefone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          cpf?: string | null
          created_at?: string
          email: string
          empresa?: string | null
          id?: string
          nome: string
          telefone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cpf?: string | null
          created_at?: string
          email?: string
          empresa?: string | null
          id?: string
          nome?: string
          telefone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      veiculos: {
        Row: {
          created_at: string
          id: string
          latitude: number | null
          longitude: number | null
          motorista: string | null
          placa: string
          status: string
          tipo: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          motorista?: string | null
          placa: string
          status?: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          motorista?: string | null
          placa?: string
          status?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_date_available: {
        Args: { _data: string; _tipo: string }
        Returns: boolean
      }
      get_booked_dates: {
        Args: { _tipo: string }
        Returns: {
          data_agendada: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "ADM" | "Gerente" | "Diretor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["ADM", "Gerente", "Diretor"],
    },
  },
} as const
