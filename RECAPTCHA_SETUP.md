# reCAPTCHA Setup Guide

Your contact form uses Google reCAPTCHA v2 Invisible to protect against spam and bots. Here's how to configure it properly.

## Current Issue

The backend edge function is missing the `RECAPTCHA_SECRET_KEY` environment variable, which is required to verify reCAPTCHA tokens.

## Steps to Fix

### 1. Get reCAPTCHA Keys from Google

If you don't have valid reCAPTCHA keys or need to register your domain:

1. Go to [Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin)
2. Sign in with your Google account
3. Click the **+** button to register a new site
4. Fill in the form:
   - **Label**: iCrave Café (or any name you prefer)
   - **reCAPTCHA type**: Select "reCAPTCHA v2" → "Invisible reCAPTCHA badge"
   - **Domains**: Add your domains:
     - For production: `yourdomain.com`
     - For local testing: `localhost`
   - Accept the terms and submit

5. You'll receive two keys:
   - **Site Key** (public key used in frontend)
   - **Secret Key** (private key used in backend)

### 2. Update Frontend Configuration

Your current site key in `.env`:
```
VITE_RECAPTCHA_SITE_KEY=6LdkqyksAAAAANrNg5xxcoBhXp35SYKLagg9PeKa
```

If you received a new site key from Google, update this value in your `.env` file.

### 3. Configure Backend Secret in Supabase

**CRITICAL**: The secret key must be added to Supabase Edge Functions:

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard/project/nxouqdmrspaqqglpiftg)
2. Navigate to **Edge Functions** (in the left sidebar)
3. Click on **Manage secrets** or go to **Project Settings** → **Edge Functions**
4. Add a new secret:
   - **Name**: `RECAPTCHA_SECRET_KEY`
   - **Value**: Your secret key from Google (starts with `6L...`)
5. Save the secret

**Note**: After adding the secret, you may need to redeploy your edge function for changes to take effect.

### 4. Verify the Configuration

To test if everything is working:

1. Open your website in a browser
2. Navigate to the Contact page
3. Fill out the contact form
4. Submit the form
5. Check for any errors:
   - **Browser Console**: Look for reCAPTCHA errors
   - **Network Tab**: Check the response from `/functions/v1/submit-contact-form`
   - **Supabase Logs**: Check Edge Function logs for verification errors

### Common Issues

**Problem**: "reCAPTCHA verification failed" error
- **Solution**: Double-check that the secret key in Supabase matches the site key in your `.env` file (they should be a pair from the same Google reCAPTCHA registration)

**Problem**: reCAPTCHA not loading in the browser
- **Solution**: Verify the domain is registered in Google reCAPTCHA admin (including `localhost` for local development)

**Problem**: "Server configuration error"
- **Solution**: The `RECAPTCHA_SECRET_KEY` is not set in Supabase. Follow step 3 above.

**Problem**: Keys don't match or are invalid
- **Solution**: Generate new keys from Google reCAPTCHA admin console and update both frontend (`.env`) and backend (Supabase secrets)

## Current Implementation Details

- **Frontend**: Uses `react-google-recaptcha` with invisible reCAPTCHA
- **Backend**: Edge function at `supabase/functions/submit-contact-form/index.ts` verifies tokens
- **Database**: Submissions stored in `contact_submissions` table

## Security Notes

- Never commit the secret key to version control
- The `.env` file with site key can be committed (it's public-facing)
- Keep your Google account secure as it controls reCAPTCHA settings
- Monitor your reCAPTCHA dashboard for unusual activity
