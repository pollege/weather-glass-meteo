---
description: How to deploy the Weather Dashboard to Vercel
---

# Deploy to Vercel

This workflow guides you through deploying your Vite + Vanilla JS app to Vercel using GitHub. This is the industry-standard way to host modern frontend apps.

## Prerequisites
- A GitHub account
- A Vercel account (can log in with GitHub)
- Git installed locally

## Steps

1. **Initialize Git (if not already done)**
   Run these commands in your terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Weather Dashboard"
   ```

2. **Create a GitHub Repository**
   - Go to [GitHub.com/new](https://github.com/new).
   - Name it `weather-glass-dashboard`.
   - Create the repository.
   - Copy the commands to "push an existing repository".

3. **Link and Push**
   Run the commands you copied, typically:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/weather-glass-dashboard.git
   git branch -M main
   git push -u origin main
   ```

4. **Deploy on Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard).
   - Click **"Add New..."** -> **"Project"**.
   - Select your valid `weather-glass-dashboard` repository.
   - Click **Import**.
   - **Framework Preset**: Vercel should auto-detect "Vite". If not, select it.
   - **Build Command**: `npm run build` (default).
   - **Output Directory**: `dist` (default).
   - Click **Deploy**.

## Updates
Whenever you want to update the live site:
1. Make changes locally.
2. Commit and push:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```
3. Vercel will detect the push and automatically redeploy!

## Troubleshooting: Password Authentication Failed
If you see an error like `Password authentication is not supported`, it means you cannot use your standard GitHub password. You must use a **Personal Access Token (PAT)**.

**How to get a Token:**
1. Log in to GitHub and go to **Settings**.
2. Scroll down to **Developer settings** (bottom left).
3. Click **Personal access tokens** -> **Tokens (classic)**.
4. Click **Generate new token (classic)**.
5. Give it a name (e.g., "PC Antigravity").
6. **Important**: Check the box **`repo`** (Full control of private repositories).
7. Click **Generate token**.
8. **COPY** the token (it starts with `ghp_...`). You won't see it again.

**How to use it:**
- When the terminal asks for `Password for 'https://...@github.com':`, **PASTE** this token.
- *Note:* You won't see any characters appear while pasting. Just paste and press Enter.
