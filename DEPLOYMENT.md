# Deployment Guide - NusaLink

Complete guide to deploying NusaLink to production.

## Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] No console errors
- [ ] TypeScript build passes
- [ ] Environment variables prepared
- [ ] Firestore security rules configured
- [ ] Firebase project created
- [ ] GitHub repository created
- [ ] Netlify account created

## Deployment Options

1. **Netlify** (Recommended - Easy setup)
2. **Vercel** (Alternative)
3. **GitHub Pages** (Static only)
4. **Firebase Hosting** (Full Firebase integration)
5. **Self-hosted** (Full control)

## Option 1: Netlify (Recommended)

### Step 1: Prepare Repository

```bash
# Initialize git if not done
git init

# Add all files
git add .

# Create initial commit
git commit -m "NusaLink v1.0.0"

# Create GitHub repository
# Then push
git remote add origin https://github.com/yourusername/nusalink.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Sign in or create account
3. Click "Add new site" → "Import an existing project"
4. Select GitHub and authorize
5. Choose your nusalink repository
6. Configure build settings:
   - **Base directory**: frontend
   - **Build command**: npm run build
   - **Publish directory**: dist

### Step 3: Add Environment Variables

In Netlify Site Settings:

1. Go to "Build & deploy" → "Environment"
2. Click "Edit variables"
3. Add each variable from your `.env.local`:
   ```
   VITE_FIREBASE_API_KEY = [your key]
   VITE_FIREBASE_AUTH_DOMAIN = [your domain]
   VITE_FIREBASE_PROJECT_ID = [your project]
   VITE_FIREBASE_STORAGE_BUCKET = [your bucket]
   VITE_FIREBASE_MESSAGING_SENDER_ID = [your id]
   VITE_FIREBASE_APP_ID = [your app id]
   VITE_FIREBASE_MEASUREMENT_ID = [your measurement id]
   VITE_ADMIN_SECRET = YOUR_ADMIN_SECRET
   VITE_ENVIRONMENT = production
   ```

### Step 4: Deploy

1. Go to "Deployments"
2. Click "Deploy site"
3. Wait for build to complete (5-10 minutes)
4. Get your live URL: `https://[name].netlify.app`

### Step 5: Configure Custom Domain

1. In Netlify Site Settings
2. Go to "Domain management"
3. Add custom domain
4. Update DNS records
5. Wait for SSL certificate (automatic)

### Step 6: Add Firebase OAuth Redirect

1. Go to Firebase Console
2. Authentication → Settings
3. Add authorized redirect URI:
   - `https://yourdomain.com`
   - `https://yourdomain.netlify.app`

---

## Option 2: Vercel

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
cd frontend
vercel
```

### Step 3: Configure

Follow prompts:
- Link to GitHub repo (y)
- Use existing project (n)
- Project name: nusalink
- Framework: Vite
- Build command: npm run build
- Output: dist

### Step 4: Add Environment Variables

```bash
vercel env add VITE_FIREBASE_API_KEY
# Repeat for all variables
```

### Step 5: Redeploy

```bash
vercel --prod
```

---

## Option 3: Firebase Hosting

### Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

### Step 2: Login

```bash
firebase login
```

### Step 3: Initialize

```bash
firebase init hosting
```

Select options:
- Use existing project: nusalink
- Public directory: frontend/dist
- Single page app: Yes

### Step 4: Build

```bash
cd frontend
npm run build
```

### Step 5: Deploy

```bash
firebase deploy --only hosting
```

---

## Post-Deployment

### 1. Verify Deployment

- [ ] Visit deployed URL
- [ ] Test all features
- [ ] Check console for errors
- [ ] Verify Firebase connection
- [ ] Test authentication
- [ ] Check Firestore queries

### 2. Monitor Performance

```bash
# View logs
firebase functions:log

# Check Firestore usage
firebase firestore:usage

# Check storage usage
firebase storage:usage
```

### 3. Configure DNS

If using custom domain:

```
Type: A
Name: @ (or www)
Value: Netlify/Vercel DNS
TTL: 300
```

### 4. Enable HTTPS

- Netlify: Automatic with Let's Encrypt
- Vercel: Automatic
- Firebase: Automatic
- Self-hosted: Use Certbot

### 5. Setup Monitoring

Configure alerts for:
- High error rates
- Performance degradation
- High costs
- Security issues

---

## Firestore Production Setup

### 1. Update Security Rules

Go to Firestore → Rules and replace test rules:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Authenticated users only
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      allow read: if request.auth != null;
    }

    match /organizations/{orgId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }

    match /connection_requests/{requestId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }

    match /opportunities/{oppId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.postedBy;
    }
  }
}
```

### 2. Create Indexes

Go to Firestore → Indexes and create:

1. **organizations** - status, createdAt
2. **connection_requests** - fromUserId, status
3. **opportunities** - category, createdAt

### 3. Enable Backups

In Firestore:
1. Go to Backups
2. Enable automatic backups
3. Set retention period

---

## Firebase Storage Setup

### 1. Configure CORS (if needed)

```bash
gsutil cors set cors.json gs://nusalink-9ab80.appspot.com
```

Where `cors.json`:
```json
[
  {
    "origin": ["https://yourdomain.com"],
    "method": ["GET", "HEAD", "DELETE"],
    "responseHeader": ["Content-Type"],
    "maxAgeSeconds": 3600
  }
]
```

### 2. Configure File Size Limit

In Firebase Console → Storage:
- Max upload: 10MB (default)
- Allowed types: pdf, doc, docx, jpg, png

---

## Performance Optimization

### 1. Enable Caching

In Netlify site settings:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=3600"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### 2. Enable Compression

Netlify automatically compresses with gzip/brotli.

### 3. Optimize Images

Current images are optimized. For future images:
```bash
# Use next-optimized-images or similar
npm install next-optimized-images
```

---

## Monitoring & Analytics

### 1. Add Google Analytics

In Firebase:
1. Go to Project Settings
2. Integrations → Google Analytics
3. Enable analytics
4. Code already in app

### 2. Monitor Errors

In Firebase Console:
- Go to Performance
- Monitor response times
- Check error rates

### 3. Setup Alerts

In Netlify:
1. Analytics → Monitor
2. Create alert for:
   - Deployment failures
   - High error rates
   - Traffic spikes

---

## Rollback Plan

### If Deployment Fails

1. **Check Netlify Logs**
   ```
   Build failed? View build log for details
   ```

2. **Previous Version Available**
   - Netlify keeps deployment history
   - Click "Publish deploy" on previous version
   - Takes effect immediately

3. **Firebase Backup**
   - Firestore data unchanged
   - Can restore from backup if needed

---

## Scaling Considerations

### Current Capacity

The system can handle:
- 1,000+ users
- 10,000+ organizations
- 100,000+ requests/month
- Limited by Firestore quotas

### When to Scale

Consider when:
- Approaching Firestore limits
- Response times slow
- High user growth
- Multiple regions needed

### Scaling Options

1. **Firestore**: Automatically scales
2. **Cloud Functions**: Add serverless backend
3. **CDN**: Add content delivery network
4. **Database**: Migrate to Cloud SQL for complex queries
5. **Load Balancing**: Add load balancer

---

## Cost Estimation

### Typical Monthly Costs (Startup Phase)

- **Netlify**: Free tier → $19/mo (paid)
- **Firebase**: Pay-as-you-go
  - Authentication: Free (first 1M)
  - Firestore: $0.06 per 100k reads
  - Storage: $0.18/GB
  - Typical: $5-20/mo initially

### Budget Optimization

1. **Firestore**: Use indexes for efficiency
2. **Storage**: Archive old files
3. **Bandwidth**: Use CDN
4. **Compute**: Optimize Cloud Functions
5. **Monitoring**: Use free tier limits

---

## Maintenance Schedule

### Daily
- [ ] Monitor error logs
- [ ] Check user reports

### Weekly
- [ ] Review performance metrics
- [ ] Check cost dashboard
- [ ] Update dependencies

### Monthly
- [ ] Security audit
- [ ] Backup verification
- [ ] Capacity planning
- [ ] User feedback review

### Quarterly
- [ ] Major security audit
- [ ] Performance optimization
- [ ] Cost analysis
- [ ] Feature roadmap update

---

## Disaster Recovery

### Backup Plan

1. **Firebase Backups**: Automatic (7-day retention)
2. **GitHub**: Version control
3. **Code Export**: Daily snapshots
4. **Database Export**: Weekly Firestore exports

### Recovery Procedures

**Code Issue**
1. Check Git history
2. Rollback commit
3. Redeploy

**Data Issue**
1. Check Firestore backups
2. Restore from snapshot
3. Verify data integrity

**Infrastructure Issue**
1. Redeploy to same region
2. Or migrate to different region
3. Update DNS if needed

---

## Security Checklist

- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] CORS configured
- [ ] Rate limiting enabled
- [ ] Input validation enforced
- [ ] Admin secret protected
- [ ] API keys restricted
- [ ] Firestore rules tested
- [ ] Firebase auth configured
- [ ] Email verification required
- [ ] Backup encryption enabled

---

## Documentation After Deployment

Update:
1. [ ] Production URL in README
2. [ ] Status page
3. [ ] Runbook for incidents
4. [ ] Deployment procedures
5. [ ] Rollback procedures

---

## Deployment Checklist

- [ ] Local build passes
- [ ] All tests passing
- [ ] Environment configured
- [ ] Firebase rules updated
- [ ] Domain configured
- [ ] SSL certificate ready
- [ ] Email configured
- [ ] Analytics enabled
- [ ] Monitoring setup
- [ ] Alerts configured
- [ ] Backup enabled
- [ ] Documentation updated

---

## Support & Help

- **Netlify Support**: support.netlify.com
- **Firebase Support**: firebase.google.com/support
- **GitHub Issues**: Report bugs
- **Community**: Stack Overflow, Dev.to

---

**Deployment Guide Version**: 1.0.0
**Last Updated**: 2026-05-02
**Recommended Platform**: Netlify
