
-- Create a table for user data
CREATE TABLE IF NOT EXISTS public.user_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  key TEXT NOT NULL,
  data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (user_id, key)
);

-- Enable Row Level Security
ALTER TABLE public.user_data ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own data" 
ON public.user_data 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own data" 
ON public.user_data 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own data" 
ON public.user_data 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own data" 
ON public.user_data 
FOR DELETE 
USING (auth.uid() = user_id);

-- Add function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_user_data_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to update the updated_at column
CREATE TRIGGER set_user_data_updated_at
BEFORE UPDATE ON public.user_data
FOR EACH ROW
EXECUTE FUNCTION public.handle_user_data_updated_at();

-- Create function to sync user data
CREATE OR REPLACE FUNCTION public.sync_user_data(
  p_user_id UUID,
  p_key TEXT,
  p_data JSONB,
  p_last_synced TIMESTAMP WITH TIME ZONE
) RETURNS JSONB AS $$
DECLARE
  db_data JSONB;
  db_updated_at TIMESTAMP WITH TIME ZONE;
  result JSONB;
BEGIN
  -- Get the current data and last updated time from the database
  SELECT data, updated_at INTO db_data, db_updated_at
  FROM public.user_data
  WHERE user_id = p_user_id AND key = p_key;
  
  IF db_data IS NULL THEN
    -- No data in database, insert local data
    INSERT INTO public.user_data (user_id, key, data)
    VALUES (p_user_id, p_key, p_data);
    
    result := jsonb_build_object(
      'success', TRUE,
      'data', p_data,
      'synced_at', now(),
      'source', 'local'
    );
  ELSIF p_last_synced IS NULL OR db_updated_at > p_last_synced THEN
    -- Database data is newer, return it
    result := jsonb_build_object(
      'success', TRUE,
      'data', db_data,
      'synced_at', now(),
      'source', 'server'
    );
  ELSE
    -- Local data is newer or same age, update database
    UPDATE public.user_data
    SET data = p_data, updated_at = now()
    WHERE user_id = p_user_id AND key = p_key;
    
    result := jsonb_build_object(
      'success', TRUE,
      'data', p_data,
      'synced_at', now(),
      'source', 'local'
    );
  END IF;
  
  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
