# Deployment Guide

Official Office of International Relations (OIR) Portal - IISER Kolkata.
Crafted with Next.js (App Router), Tailwind CSS, Framer Motion, and designed for Supabase.

---

## 1. Local Development Launch

First, ensure dependencies are fully installed:
```bash
npm install
```

Start the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 2. Setting Up the Supabase Database Backend

This portal is pre-configured to automatically save Contact Form submissions to a Supabase database if environment keys are present, else it falls back gracefully to local storage caching.

Follow these steps to configure your permanent production Supabase database:

### Step 2.1: Run Database Schema
1. Create a free account at [Supabase](https://supabase.com).
2. Create a new project called **OIR-IISER-Kolkata**.
3. Open the **SQL Editor** from the left-hand navigation pane.
4. Open the `supabase-schema.sql` file created in your project root, copy the contents, paste them into the SQL editor, and click **Run**.
5. This automatically creates the `enquiries` and `website_content` tables, registers the necessary constraints, enables Row Level Security (RLS), and registers public and authenticated admin access policies.

---

## 3. Configuring Production Environment Variables

Once your Supabase database is provisioned:

1. Navigate to your Supabase Project Settings → **API**.
2. Retrieve your **Project URL** and **Anon API Key**.
3. Create a production `.env.local` or configure your cloud environment (Vercel, AWS, etc.) with the following secrets:

```env
# Supabase keys
NEXT_PUBLIC_SUPABASE_URL="https://your-supabase-project-id.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-api-key-string"

# Optional: Administrative passcode override
ADMIN_PASSCODE="oir-iiserkol-2026"
```

---

## 4. Production Build & Deploys

To compile a highly optimized standalone production build of the website:

```bash
npm run build
```

This compiles type safety and generates optimized assets under the `.next/` standalone directory.

### Deploying to Vercel (Recommended)
1. Push this workspace to your GitHub repository.
2. Link your repository in [Vercel](https://vercel.com).
3. Insert the environment parameters under settings.
4. Click **Deploy**. Vercel will build, provision HTTPS, and deploy your live OIR portal globally.

---

## 5. Administrative Credentials

Access the OIR Administrative Console directly via the **Admin Portal** link in the header or the **CMS** shortcut.
- Default Master Passcode: `oir-iiserkol-2026`
- Alternative: `admin123`

*Inside the CMS panel, you can manage news, event registrations, signed MoUs, and export client submission logs with a single click.*
