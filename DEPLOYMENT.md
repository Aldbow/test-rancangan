# Panduan Deployment

Panduan lengkap untuk deploy Sistem Penilaian Kinerja Penyedia ke berbagai platform hosting.

## 🚀 Platform Deployment yang Didukung

- **Vercel** (Recommended)
- **Netlify**
- **Railway**
- **Heroku**
- **VPS/Server Mandiri**

## 🔧 Persiapan Sebelum Deploy

### 1. Environment Variables
Pastikan semua environment variables sudah disiapkan:

```bash
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
GOOGLE_SPREADSHEET_ID=your-google-spreadsheet-id
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-nextauth-secret-key
```

### 2. Build Test
Pastikan aplikasi bisa di-build tanpa error:

```bash
npm run build
```

## 🌟 Deployment ke Vercel (Recommended)

### Menggunakan Vercel CLI

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login ke Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Set Environment Variables**
```bash
vercel env add GOOGLE_SERVICE_ACCOUNT_EMAIL
vercel env add GOOGLE_PRIVATE_KEY
vercel env add GOOGLE_SPREADSHEET_ID
vercel env add NEXTAUTH_URL
vercel env add NEXTAUTH_SECRET
```

### Menggunakan Vercel Dashboard

1. **Connect Repository**
   - Buka [Vercel Dashboard](https://vercel.com/dashboard)
   - Klik "New Project"
   - Import repository dari GitHub/GitLab

2. **Configure Build Settings**
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

3. **Set Environment Variables**
   - Buka tab "Environment Variables"
   - Tambahkan semua environment variables yang diperlukan

4. **Deploy**
   - Klik "Deploy"
   - Tunggu proses deployment selesai

## 🔷 Deployment ke Netlify

### Menggunakan Netlify CLI

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build Project**
```bash
npm run build
npm run export
```

3. **Deploy**
```bash
netlify deploy --prod --dir=out
```

### Menggunakan Netlify Dashboard

1. **Connect Repository**
   - Buka [Netlify Dashboard](https://app.netlify.com/)
   - Klik "New site from Git"
   - Connect repository

2. **Build Settings**
   - Build command: `npm run build && npm run export`
   - Publish directory: `out`

3. **Environment Variables**
   - Buka "Site settings" > "Environment variables"
   - Tambahkan semua environment variables

## 🚂 Deployment ke Railway

1. **Connect Repository**
   - Buka [Railway Dashboard](https://railway.app/)
   - Klik "New Project" > "Deploy from GitHub repo"

2. **Environment Variables**
   - Buka tab "Variables"
   - Tambahkan semua environment variables

3. **Deploy**
   - Railway akan otomatis deploy setelah push ke repository

## 🟣 Deployment ke Heroku

1. **Install Heroku CLI**
```bash
# Download dari https://devcenter.heroku.com/articles/heroku-cli
```

2. **Login dan Create App**
```bash
heroku login
heroku create your-app-name
```

3. **Set Environment Variables**
```bash
heroku config:set GOOGLE_SERVICE_ACCOUNT_EMAIL="your-email"
heroku config:set GOOGLE_PRIVATE_KEY="your-private-key"
heroku config:set GOOGLE_SPREADSHEET_ID="your-spreadsheet-id"
heroku config:set NEXTAUTH_URL="https://your-app-name.herokuapp.com"
heroku config:set NEXTAUTH_SECRET="your-secret"
```

4. **Deploy**
```bash
git push heroku main
```

## 🖥️ Deployment ke VPS/Server Mandiri

### Menggunakan PM2 (Process Manager)

1. **Setup Server**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2
```

2. **Clone dan Setup Project**
```bash
git clone <your-repository>
cd supplier-performance-evaluation
npm install
npm run build
```

3. **Create PM2 Ecosystem File**
```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'supplier-evaluation',
    script: 'npm',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      GOOGLE_SERVICE_ACCOUNT_EMAIL: 'your-email',
      GOOGLE_PRIVATE_KEY: 'your-private-key',
      GOOGLE_SPREADSHEET_ID: 'your-spreadsheet-id',
      NEXTAUTH_URL: 'https://your-domain.com',
      NEXTAUTH_SECRET: 'your-secret'
    }
  }]
}
```

4. **Start Application**
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Setup Nginx Reverse Proxy

1. **Install Nginx**
```bash
sudo apt install nginx
```

2. **Create Nginx Config**
```nginx
# /etc/nginx/sites-available/supplier-evaluation
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

3. **Enable Site**
```bash
sudo ln -s /etc/nginx/sites-available/supplier-evaluation /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 🔒 SSL Certificate dengan Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL Certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

## 📊 Monitoring dan Maintenance

### Health Check Endpoint

Tambahkan health check endpoint di `src/app/api/health/route.ts`:

```typescript
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
}
```

### Monitoring dengan PM2

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs

# Restart app
pm2 restart supplier-evaluation
```

## 🔧 Troubleshooting Deployment

### Common Issues

1. **Build Errors**
   - Pastikan semua dependencies terinstall
   - Check TypeScript errors: `npm run lint`

2. **Environment Variables Not Working**
   - Pastikan format GOOGLE_PRIVATE_KEY benar (dengan \n)
   - Restart aplikasi setelah mengubah env vars

3. **Google Sheets API Errors**
   - Pastikan service account memiliki akses ke spreadsheet
   - Check API quotas di Google Cloud Console

4. **Memory Issues**
   - Increase memory limit untuk Node.js: `NODE_OPTIONS="--max-old-space-size=1024"`

### Performance Optimization

1. **Enable Compression**
```javascript
// next.config.js
module.exports = {
  compress: true,
  // ... other configs
}
```

2. **Database Connection Pooling**
   - Implement connection pooling untuk Google Sheets API
   - Cache frequently accessed data

## 📝 Post-Deployment Checklist

- [ ] Aplikasi dapat diakses melalui URL production
- [ ] Login PPK berfungsi dengan benar
- [ ] Dashboard menampilkan data dari Google Sheets
- [ ] Form penilaian dapat menyimpan data
- [ ] SSL certificate aktif (HTTPS)
- [ ] Monitoring dan logging berfungsi
- [ ] Backup strategy sudah disiapkan

## 🆘 Support

Jika mengalami masalah deployment:
1. Check logs aplikasi
2. Verify environment variables
3. Test Google Sheets API connection
4. Contact support team dengan detail error message
