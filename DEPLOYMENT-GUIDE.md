# 🚀 Rengin Tech Website - Deployment Guide

## 📍 Where Your Files Are Located

Your project is located in: `/home/z/my-project/`

### Important Files & Folders:
```
/home/z/my-project/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main website homepage
│   │   ├── admin/
│   │   │   └── page.tsx          # Admin panel
│   │   └── api/                  # Backend API endpoints
│   ├── components/ui/            # UI components
│   └── lib/
│       ├── db.ts                 # Database connection
│       └── utils.ts              # Utility functions
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── dev.db                    # SQLite database file
├── public/
│   └── uploads/                  # Uploaded images (created when you upload)
├── package.json                  # Project dependencies
└── README-ADMIN-GUIDE.md         # Admin guide
```

---

## 🌐 How to Make Your Website Online

### Option 1: Vercel (Recommended - Free & Easy)

#### Step 1: Create GitHub Repository
```bash
# Create a new repository on GitHub first
git init
git add .
git commit -m "Initial commit - Rengin Tech Website"
git branch -M main
git remote add origin https://github.com/yourusername/rengin-tech.git
git push -u origin main
```

#### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up with your GitHub account
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect it's a Next.js project
6. Click "Deploy"

#### Step 3: Environment Variables
In Vercel dashboard, add environment variables:
1. Go to Project Settings → Environment Variables
2. Add: `DATABASE_URL` with your database URL
3. For production, you'll need a external database like:
   - [PlanetScale](https://planetscale.com) (Free tier available)
   - [Supabase](https://supabase.com) (Free tier available)
   - [Neon](https://neon.tech) (Free tier available)

#### Step 4: Update Database for Production
1. Install Prisma CLI: `npm install -g prisma`
2. Generate Prisma Client: `prisma generate`
3. Push schema to production: `prisma db push`

### Option 2: Netlify (Free & Easy)

#### Step 1: Build for Production
```bash
npm run build
```

#### Step 2: Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up and drag your `out` folder (if static) or connect GitHub
3. For Next.js, use the "Next.js" preset
4. Add environment variables in Netlify dashboard

### Option 3: Railway (Simple & Affordable)

#### Step 1: Install Railway CLI
```bash
npm install -g @railway/cli
```

#### Step 2: Deploy
```bash
railway login
railway init
railway up
```

### Option 4: Traditional Hosting (VPS/Dedicated)

#### Step 1: Install Node.js on Server
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# CentOS/RHEL
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
```

#### Step 2: Deploy Files
```bash
# Upload your project files to server
scp -r /home/z/my-project/* user@your-server:/var/www/html/

# On server:
cd /var/www/html/
npm install
npm run build
npm start
```

#### Step 3: Setup Process Manager
```bash
# Install PM2
npm install -g pm2

# Start your app
pm2 start npm --name "rengin-tech" -- start

# Make it start on boot
pm2 startup
pm2 save
```

---

## 🔧 Before Going Live - IMPORTANT!

### 1. Change Admin Credentials
Edit `/src/app/admin/page.tsx`:
```typescript
// Find this line and change it:
if (loginForm.email === 'your-email@domain.com' && loginForm.password === 'your-secure-password')
```

### 2. Update Email Address
Edit these files:
- `/src/app/api/contact/route.ts`
- `/src/app/api/booking/route.ts`

Change: `to: "rengintech@gmail.com"` to your actual email

### 3. Update Contact Information
Edit `/src/app/page.tsx` to update:
- Phone numbers
- Email addresses
- Office location
- Business hours

### 4. Add Your Logo
1. Go to `http://localhost:3000/admin`
2. Login with admin credentials
3. Click "Add Client" 
4. Upload your logo using the upload button
5. Add your actual clients

---

## 📱 Mobile App Deployment

### Convert to Mobile App (Optional)

#### Using Capacitor (React Native-like)
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npx cap init RenginTech com.rengintech.app
npx cap add android
npx cap add ios
npm run build
npx cap sync
```

#### Using PWA (Progressive Web App)
Your website is already PWA-ready! Add this to `public/manifest.json`:
```json
{
  "name": "Rengin Tech",
  "short_name": "RenginTech",
  "description": "Transforming ideas into digital reality",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512x512.png", 
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

---

## 🎯 Custom Domain Setup

### Vercel Custom Domain
1. Go to Vercel project settings
2. Click "Domains"
3. Add your domain (e.g., `rengintech.com`)
4. Update DNS records as instructed by Vercel

### Netlify Custom Domain
1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records

### Traditional Hosting Domain
1. Point your domain A record to your server IP
2. Configure Nginx/Apache to serve your app

---

## 🔒 SSL/HTTPS Setup

### Automatic (Vercel/Netlify)
SSL is automatically included!

### Manual (Traditional Hosting)
```bash
# Using Certbot (Let's Encrypt)
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d rengintech.com -d www.rengintech.com
```

---

## 📊 Analytics & Monitoring

### Google Analytics
Add to `/src/app/layout.tsx`:
```tsx
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script dangerouslySetInnerHTML={{
  __html: `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `
}} />
```

### Vercel Analytics
Built-in to Vercel dashboard

### Hotjar (Heatmaps)
```html
<script>
  (function(h,o,t,j,a,r){
    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
    h._hjSettings={hjid:YOUR_HOTJAR_ID,hjsv:6};
    a=o.getElementsByTagName('head')[0];
    r=o.createElement('script');r.async=1;
    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
    a.appendChild(r);
  })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

---

## 🚀 Performance Optimization

### Image Optimization
- Use WebP format
- Compress images before uploading
- Use CDN for images

### Code Optimization
```bash
# Analyze bundle size
npm run build
npm run analyze

# Lighthouse audit
npm install -g lighthouse
lighthouse https://your-site.com
```

---

## 💰 Cost Breakdown

### Free Options (0$)
- **Vercel**: Free tier (100GB bandwidth/month)
- **Netlify**: Free tier (100GB bandwidth/month)
- **GitHub Pages**: Free (static only)
- **Firebase Hosting**: Free tier

### Low Cost Options (5-20$/month)
- **Railway**: $5-20/month
- **DigitalOcean**: $5/month droplet
- **Vultr**: $3.50/month
- **Linode**: $5/month

### Database Costs
- **PlanetScale**: Free tier available
- **Supabase**: Free tier available
- **Neon**: Free tier available

---

## 🛠️ Maintenance

### Regular Tasks
1. **Backup Database**: Weekly
2. **Update Dependencies**: Monthly
3. **Monitor Performance**: Weekly
4. **Check SSL**: Monthly
5. **Update Content**: As needed

### Backup Commands
```bash
# Backup database
cp prisma/dev.db backups/backup-$(date +%Y%m%d).db

# Backup to cloud (optional)
aws s3 cp prisma/dev.db s3://your-backup-bucket/
```

### Update Dependencies
```bash
npm update
npm audit fix
```

---

## 🆘 Troubleshooting

### Common Issues & Solutions

#### Build Fails
```bash
# Clear cache
rm -rf .next
npm run build
```

#### Database Connection Issues
```bash
# Check database file exists
ls -la prisma/dev.db

# Reset database
npx prisma db push --force-reset
```

#### Images Not Loading
- Check file paths
- Verify upload permissions
- Check CDN configuration

#### Admin Panel Not Working
- Clear browser cache
- Check environment variables
- Verify API endpoints

---

## 📞 Support Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Communities
- [Next.js Discord](https://discord.gg/nextjs)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)
- [Reddit r/nextjs](https://reddit.com/r/nextjs)

### Professional Help
- Fiverr/Upwork for custom modifications
- Freelance developers for advanced features

---

## 🎉 Quick Deployment Checklist

- [ ] Change admin password
- [ ] Update email addresses
- [ ] Add your logo and branding
- [ ] Add real client information
- [ ] Test all contact forms
- [ ] Set up custom domain
- [ ] Configure analytics
- [ ] Test on mobile devices
- [ ] Set up backups
- [ ] Monitor performance

---

## 🚀 Ready to Launch!

Your Rengin Tech website is now ready to go live! 

**Recommended Path:**
1. Use Vercel for easiest deployment
2. Set up custom domain
3. Add your actual client information
4. Test everything thoroughly
5. Launch and promote your new professional website!

Good luck! 🎯