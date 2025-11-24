# 🚀 Deployment Guide

## ✅ Step 1: GitHub (COMPLETED!)

Your code is now on GitHub at: https://github.com/sant3804/santosh_portfolio

## 🌐 Step 2: Deploy to Vercel

### Option A: Vercel Dashboard (Recommended - Easiest)

1. Go to **https://vercel.com**
2. Sign in with your GitHub account
3. Click **"Add New Project"**
4. Click **"Import Git Repository"**
5. Find and select **`santosh_portfolio`** from the list
6. Click **"Import"**
7. Vercel will auto-detect:
   - Framework: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
8. Click **"Deploy"**
9. Wait 1-2 minutes ⏳
10. Your portfolio will be live at: **`https://santosh-portfolio.vercel.app`** (or similar URL)

### Option B: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to project
cd c:\react_basis\1stgpt

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? (select your account)
# - Link to existing project? N
# - What's your project's name? santosh_portfolio
# - In which directory is your code located? ./
# - Want to override settings? N

# Deploy to production
vercel --prod
```

## 🔄 Future Updates

Whenever you make changes:

```bash
# Save changes
git add .
git commit -m "Description of changes"
git push

# Vercel will automatically redeploy! 🎉
```

## 🎯 Your URLs

- **GitHub Repo**: https://github.com/sant3804/santosh_portfolio
- **Vercel Live Site**: Will be generated after deployment (e.g., https://santosh-portfolio.vercel.app)

## ⚙️ Configuration Files Already Set Up

✅ `vercel.json` - Vercel configuration
✅ `.gitignore` - Files to ignore in git
✅ `README.md` - Project documentation
✅ `package.json` - Dependencies and scripts

## 🎨 Custom Domain (Optional)

After deploying to Vercel:

1. Go to your project dashboard on Vercel
2. Click "Settings" → "Domains"
3. Add your custom domain (if you have one)
4. Follow DNS configuration instructions

## 🐛 Troubleshooting

### Build fails on Vercel?
- Check that all dependencies are in `package.json`
- Verify build works locally: `npm run build`
- Check Vercel build logs for specific errors

### Site not updating?
- Check GitHub that changes were pushed
- Vercel auto-deploys from main branch
- Check Vercel dashboard for deployment status

## 📧 Need Help?

If you encounter issues:
1. Check Vercel build logs
2. Verify GitHub repository is public
3. Ensure all files are committed and pushed

---

🎉 **Congratulations! Your portfolio is ready to go live!**
