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
