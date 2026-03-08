
-- Fix the overly permissive policies
DROP POLICY IF EXISTS "Trigger can insert profiles" ON public.profiles;
-- The handle_new_user trigger runs as SECURITY DEFINER, so no INSERT policy needed for profiles

-- Fix the date check policy - already covered by "Users can view own" + "ADM/Gerente can view all"
DROP POLICY IF EXISTS "Authenticated can check dates" ON public.agendamentos;
