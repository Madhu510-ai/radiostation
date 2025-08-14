# Deploying Jammin' 92 Radio Frontend to Vercel

This guide will help you deploy your radio station frontend to Vercel.

## Prerequisites

1. A GitHub, GitLab, or Bitbucket account
2. A Vercel account (free at [vercel.com](https://vercel.com))

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub/GitLab/Bitbucket**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect it's a Vite project

3. **Configure Build Settings**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy your site automatically

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow the prompts**
   - Link to existing project or create new
   - Confirm build settings
   - Deploy

## Configuration Files

The following files have been configured for Vercel deployment:

- `vercel.json` - Vercel configuration
- `vite.config.js` - Vite build configuration
- `package.json` - Project dependencies and scripts

## Environment Variables

If you need to add environment variables:

1. Go to your Vercel project dashboard
2. Navigate to Settings > Environment Variables
3. Add any required variables

## Custom Domain

To add a custom domain:

1. Go to your Vercel project dashboard
2. Navigate to Settings > Domains
3. Add your domain and follow the DNS configuration instructions

## Automatic Deployments

Vercel will automatically deploy when you push to your main branch. Each pull request will also get a preview deployment.

## Troubleshooting

### Build Errors
- Check that all dependencies are in `package.json`
- Ensure `npm run build` works locally
- Check Vercel build logs for specific errors

### 404 Errors
- The `vercel.json` includes a rewrite rule to handle client-side routing
- All routes will serve `index.html`

### Performance Issues
- Assets are automatically optimized by Vercel
- Static assets are cached with appropriate headers

## Support

For more help:
- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [Vercel Support](https://vercel.com/support)
