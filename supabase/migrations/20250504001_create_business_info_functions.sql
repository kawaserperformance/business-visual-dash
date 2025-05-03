
-- Create stored function to upsert business info
CREATE OR REPLACE FUNCTION public.upsert_business_info(
  p_user_id UUID,
  p_data JSONB
) RETURNS void AS $$
BEGIN
  INSERT INTO public.business_info (user_id, data)
  VALUES (p_user_id, p_data)
  ON CONFLICT (user_id) 
  DO UPDATE SET 
    data = p_data,
    updated_at = now();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create stored function to get business info
CREATE OR REPLACE FUNCTION public.get_business_info(
  p_user_id UUID
) RETURNS JSONB AS $$
DECLARE
  result JSONB;
BEGIN
  SELECT data INTO result
  FROM public.business_info
  WHERE user_id = p_user_id;
  
  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update table name to match our function expectations
ALTER TABLE IF EXISTS public.business_information
  RENAME TO business_info;
