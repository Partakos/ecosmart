import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export interface UserProfile {
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
  empresa: string;
}

export function useProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }
    supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .single()
      .then(({ data }) => {
        if (data) {
          setProfile({
            nome: data.nome || "",
            email: data.email || "",
            cpf: (data as any).cpf || "",
            telefone: (data as any).telefone || "",
            empresa: (data as any).empresa || "",
          });
        }
        setLoading(false);
      });
  }, [user]);

  return { profile, loading };
}
