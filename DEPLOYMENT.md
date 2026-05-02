# Deployment Guide - Shaffia Hospital Portal

This guide provides step-by-step instructions for deploying the Shaffia Hospital Management system to a production environment.

## Recommended Platforms

### 1. Railway (Recommended for SQLite)
Railway is ideal because it supports persistent volumes, which are required for SQLite database files (`dev.db`).
- **Pros**: Easy setup, persistent storage, automatic SSL.
- **Setup**:
  1. Connect your GitHub repository.
  2. Add a **Volume** and mount it to `/app/prisma` or wherever your DB is located.
  3. Set environment variables (see below).

### 2. Vercel (Requires Database Change)
Vercel is the fastest for Next.js but **does not support SQLite persistent storage**. To use Vercel, you must switch to a hosted PostgreSQL database (e.g., Supabase, Neon, or Vercel Postgres).
- **Setup**:
  1. Update `prisma/schema.prisma` provider to `postgresql`.
  2. Run `npx prisma db push` to your new DB.
  3. Connect GitHub to Vercel.

---

## Environment Variables

Ensure the following variables are set in your hosting dashboard:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `DATABASE_URL` | Connection string for Prisma | `file:./dev.db` (for SQLite) |
| `JWT_SECRET` | Secret key for session tokens | `your-long-random-secret-key` |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID | `xxx-xxx.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret | `GOCSPX-xxxxxx` |
| `NEXT_PUBLIC_APP_URL` | The production URL of your site | `https://shaffia-hospital.vercel.app` |

---

## Deployment Steps

### 1. Prepare the Database
If you are using SQLite on a platform like Railway:
- Ensure `npx prisma migrate deploy` or `npx prisma db push` is run in your CI/CD pipeline.
- I have added a `"postinstall": "prisma generate"` script to `package.json` to ensure the client is ready.

### 2. Build and Start
The standard Next.js commands will work:
```bash
npm run build
npm start
```

### 3. Production Considerations
- **Security**: Change all default admin passwords immediately after deployment.
- **Backups**: If using SQLite, regularly download/backup the `dev.db` file.
- **SSL**: Ensure your domain is served over HTTPS (standard on Vercel/Railway).

---

## Local to Production Migration Checklist
- [ ] Set `NODE_ENV` to `production`.
- [ ] Generate a strong `JWT_SECRET`.
- [ ] Configure Google OAuth for your production domain in the [Google Cloud Console](https://console.cloud.google.com/).
- [ ] Run `npx prisma generate` to sync the client with your schema.
