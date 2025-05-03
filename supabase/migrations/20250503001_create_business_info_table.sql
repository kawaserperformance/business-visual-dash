
-- Create a table for business information
CREATE TABLE public.business_info (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  UNIQUE (user_id)
);

-- Enable Row Level Security
ALTER TABLE public.business_info ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own business info" 
ON public.business_info 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own business info" 
ON public.business_info 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own business info" 
ON public.business_info 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own business info" 
ON public.business_info 
FOR DELETE 
USING (auth.uid() = user_id);

-- Add function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to update the updated_at column
CREATE TRIGGER set_updated_at
BEFORE UPDATE ON public.business_info
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();
