CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE m text := NULLIF(NEW.raw_user_meta_data->>'mobile', '');
BEGIN
  IF m IS NOT NULL AND EXISTS (SELECT 1 FROM public.profiles WHERE mobile = m) THEN
    m := NULL;
  END IF;
  INSERT INTO public.profiles (id, full_name, mobile, email)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', m, NEW.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END; $$;
REVOKE UPDATE ON public.profiles FROM authenticated;
GRANT UPDATE (full_name, mobile, goal, experience_level, preferred_time, selected_plan) ON public.profiles TO authenticated;