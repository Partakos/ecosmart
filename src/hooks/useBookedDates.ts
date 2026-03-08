import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export function useBookedDates(tipo: string) {
  const [bookedDates, setBookedDates] = useState<Date[]>([]);

  useEffect(() => {
    const fetchDates = async () => {
      const { data } = await supabase.rpc("get_booked_dates", { _tipo: tipo });
      if (data) {
        setBookedDates(data.map((d: any) => new Date(d.data_agendada + "T12:00:00")));
      }
    };
    fetchDates();
  }, [tipo]);

  return bookedDates;
}
