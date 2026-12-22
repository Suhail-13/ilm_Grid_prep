# Zoho Mail Custom SMTP Setup for ilm Grid prep (Supabase)

Configure Zoho Mail (`loginprep@zohomail.in`) as the Custom SMTP provider in Supabase so first-time **Email OTP / Verification** emails are delivered reliably for project `https://okguopsghkgobgcldkge.supabase.co`.

## 1. Enable Email Provider & OTP in Supabase Auth
1. Open **Supabase Dashboard** -> **Authentication** -> **Providers** -> **Email**.
2. Ensure **Enable Email provider** is **ON**.
3. Ensure **Confirm email** is **ON** (so new registrations require email verification / OTP).
4. Under **Authentication** -> **Email Templates**, verify **Confirm signup** / **Magic Link** includes `{{ .Token }}` if using 6-digit Email OTP verification.

## 2. Configure Zoho Mail Custom SMTP
1. Open **Supabase Dashboard** -> **Authentication** -> **SMTP Settings** (under Project Settings / Auth SMTP).
2. Turn **Enable Custom SMTP** **ON**.
3. Fill in the exact fields:
   - **Sender email:** `loginprep@zohomail.in`
   - **Sender name:** `ilm Grid prep`
   - **Host:** `smtp.zoho.in` *(use `smtp.zoho.com` if your Zoho Mail account is hosted on `.com` instead of `.in`)*
   - **Port:** `465` (SSL) or `587` (TLS / STARTTLS)
   - **Username:** `loginprep@zohomail.in`
   - **Password:** Your Zoho Mail password *(or a Zoho **App Password** from Zoho Account Security -> App Passwords if 2FA is enabled — never hardcode passwords in app code)*
4. Click **Save**.

## 3. Test Real Signup & OTP Delivery
1. Open the app, select a class (**Class 8**, **Class 10**, or **UG**), and choose **Register**.
2. Enter **Full Name**, **Email**, and **Password**, then tap **Register & Send Email Verification**.
3. Check the target email inbox (and Spam/Promotions folder) for an email from `loginprep@zohomail.in`.
4. Enter the 6-digit OTP in **Verify Email OTP** (or use the **Resend OTP / Verification Email** button after the 45-second cooldown).
