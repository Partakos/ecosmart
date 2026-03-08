
-- Function to check if a date is available for a given tipo
CREATE OR REPLACE FUNCTION public.check_date_available(_data date, _tipo text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (
    SELECT 1 FROM public.agendamentos
    WHERE data_agendada = _data AND tipo = _tipo AND status != 'Cancelado'
  )
$$;

-- Function to get booked dates for a tipo (for calendar display)
CREATE OR REPLACE FUNCTION public.get_booked_dates(_tipo text)
RETURNS TABLE(data_agendada date)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT DISTINCT a.data_agendada FROM public.agendamentos a
  WHERE a.tipo = _tipo AND a.status != 'Cancelado'
$$;
