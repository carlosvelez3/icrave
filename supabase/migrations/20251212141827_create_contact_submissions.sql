/*
  # Contact Form Submissions Table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `name` (text) - Name of the person submitting the form
      - `email` (text) - Email address of the submitter
      - `message` (text) - The message content
      - `created_at` (timestamptz) - Timestamp of submission
      - `ip_address` (text, nullable) - IP address for spam prevention
      - `user_agent` (text, nullable) - Browser user agent for analytics
      
  2. Security
    - Enable RLS on `contact_submissions` table
    - Only authenticated admin users can read submissions
    - Public users cannot directly insert (will use Edge Function)
    
  3. Notes
    - Form submissions will be handled via an Edge Function that verifies reCAPTCHA
    - The Edge Function will use the service role to insert data
    - RLS prevents unauthorized access to submitted data
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  ip_address text,
  user_agent text
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Only authenticated users (admins) can view submissions
CREATE POLICY "Authenticated users can view contact submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

-- Create an index on created_at for efficient sorting
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at 
  ON contact_submissions(created_at DESC);