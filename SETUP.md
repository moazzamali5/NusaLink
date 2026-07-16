# Setup Guide - NusaLink Development Environment

This guide walks you through setting up NusaLink for development and production deployment.

## Prerequisites

Before starting, ensure you have:
- Node.js 18.x or higher (`node --version`)
- npm 9.x or higher (`npm --version`)
- Python 3.8+ (for utilities)
- Git
- A code editor (VS Code recommended)
- Firebase account (free tier available)

## Step 1: Initial Project Setup

### 1.1 Clone Repository
```bash
git clone https://github.com/yourusername/nusalink.git
cd NusaLink
```

### 1.2 Check Node Version
```bash
node --version  # Should be v18.x or higher
npm --version   # Should be 9.x or higher
```

## Step 2: Firebase Setup

### 2.1 Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project"
3. Enter project name: "nusalink"
4. Enable Google Analytics (optional)
5. Click "Create project" and wait for completion

### 2.2 Enable Authentication
1. In Firebase Console, go to Authentication
2. Click "Get started"
3. Enable "Email/Password"
   - Allow password account creation
4. Enable "Google"
   - Add your domain to OAuth authorized redirect URIs
   - Add localhost:5173 for development

### 2.3 Setup Firestore Database
1. Go to Firestore Database section
2. Click "Create database"
3. Choose location closest to your users
4. Start in **Test mode** (for development)
5. Click "Create"

### 2.4 Setup Cloud Storage
1. Go to Storage section
2. Click "Get started"
3. Choose the same location as Firestore
4. Start in Test mode
5. Click "Done"

### 2.5 Create Web App
1. Go to Project Settings (gear icon)
2. Click "Add App" → Web
3. Register app name: "NusaLink Web"
4. Copy the Firebase configuration object
5. You'll need these credentials in Step 3

## Step 3: Environment Configuration

### 3.1 Create Environment File
```bash
cd frontend
cp .env.example .env.local
```

### 3.2 Fill Environment Variables
Edit `frontend/.env.local` with your Firebase credentials from Step 2.5:

```env
VITE_FIREBASE_API_KEY=your_api_key_from_firebase
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_ADMIN_SECRET=YOUR_ADMIN_SECRET
```

**Never commit `.env.local` - it contains sensitive data!**

## Step 4: Install Dependencies

### 4.1 Frontend Setup
```bash
cd frontend
npm install
```

Wait for all dependencies to install. This may take 2-3 minutes.

### 4.2 Verify Installation
```bash
npm list react react-router-dom firebase
```

Should show versions without errors.

## Step 5: Setup Firestore Security Rules

### 5.1 Copy Security Rules
Go to Firebase Console → Firestore Database → Rules and replace with:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own profile
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      allow read: if request.auth != null;
    }

    // Organizations can be read by anyone, written by owner
    match /organizations/{orgId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }

    // Connection requests
    match /connection_requests/{requestId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }

    // Opportunities
    match /opportunities/{opportunityId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.postedBy;
    }
  }
}
```

### 5.2 Save Rules
Click "Publish" after pasting the rules.

## Step 6: Start Development Server

### 6.1 Navigate to Frontend
```bash
cd frontend
```

### 6.2 Start Dev Server
```bash
npm run dev
```

You should see:
```
  VITE v5.4.21  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### 6.3 Open in Browser
Click the link or go to `http://localhost:5173`

You should see the NusaLink landing page.

## Step 7: Test Authentication

### 7.1 Create Test Account
1. Click "Sign Up"
2. Enter email: `test@example.com`
3. Enter password: `TestPassword123!`
4. Click "Sign Up"
5. Check your email for verification link
6. Click verification link (check spam folder)

### 7.2 Login
1. Go back to login page
2. Enter test credentials
3. Should redirect to dashboard

## Step 8: Create Admin Account (Optional)

### 8.1 Create User in Firebase Console
1. Go to Firebase Console → Authentication
2. Click "Add User"
3. Enter email and password
4. Click "Add User"

### 8.2 Set Admin Role in Firestore
1. Go to Firestore Database
2. Go to `users` collection
3. Find your user document
4. Edit `role` field, set to `admin`
5. Set `emailVerified` to `true`

### 8.3 Access Admin Dashboard
1. Login with admin account
2. Navigate to Admin Dashboard (visible in nav if role is admin)
3. Should see organization approval options

## Building for Production

### 9.1 Build Frontend
```bash
cd frontend
npm run build
```

This creates optimized production build in `dist/` folder.

### 9.2 Preview Production Build
```bash
npm run preview
```

Opens production build locally at `http://localhost:4173`.

## Deployment to Netlify

### 10.1 Push to GitHub
```bash
git add .
git commit -m "NusaLink MVP"
git push origin main
```

### 10.2 Connect Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign in or create account
3. Click "Add new site" → "Import an existing project"
4. Select GitHub and authorize
5. Choose your nusalink repository
6. Configure build:
   - Build command: `cd frontend && npm run build`
   - Publish directory: `frontend/dist`

### 10.3 Add Environment Variables
In Netlify Site Settings:
1. Go to "Build & deploy" → "Environment"
2. Add new variables (copy from your `.env.local`)
3. All VITE_* variables needed

### 10.4 Deploy
1. Go to "Deploys"
2. Click "Deploy site"
3. Wait for build to complete
4. Get your live URL

## Troubleshooting Setup

### Issue: "Module not found" errors

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Firebase credentials not working

**Solution:**
1. Verify API key in Firebase Console matches `.env.local`
2. Check domain in OAuth settings includes localhost:5173
3. Restart dev server: `npm run dev`

### Issue: Port 5173 already in use

**Solution:**
```bash
# Try specific port
npm run dev -- --port 3000

# Or kill process using port 5173
# On Windows: netstat -ano | findstr :5173
# Then: taskkill /PID <PID> /F
```

### Issue: Firestore rules rejection

**Solution:**
1. Publish Test mode rules (less restrictive)
2. Check user is logged in
3. Verify document paths in code match rules

### Issue: CSS not loading

**Solution:**
1. Hard refresh browser: `Ctrl+Shift+R` (Windows)
2. Clear Vite cache: `rm -rf .vite`
3. Restart dev server

## Firestore Indexes

For optimal performance, create these indexes:

1. **Organizations by status**
   - Collection: `organizations`
   - Fields: `status` (Ascending), `createdAt` (Descending)

2. **Connection requests by status**
   - Collection: `connection_requests`
   - Fields: `fromUserId` (Ascending), `status` (Ascending)

3. **Opportunities by category**
   - Collection: `opportunities`
   - Fields: `category` (Ascending), `createdAt` (Descending)

Firestore will prompt you to create indexes when needed.

## Development Best Practices

### Code Style
```bash
# Format code with Prettier
npm run format

# Check with ESLint
npm run lint
```

### Commit Messages
Use conventional commits:
```
feat: Add new feature
fix: Fix specific issue
docs: Update documentation
style: Code style changes
refactor: Restructure code
perf: Performance improvements
test: Add tests
chore: Build/dependency updates
```

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: Add my feature"

# Push and create PR
git push origin feature/my-feature
```

## Next Steps

1. ✅ Explore the codebase
2. ✅ Test all user workflows
3. ✅ Create admin accounts
4. ✅ Submit test organizations
5. ✅ Test connection requests
6. ✅ Post test opportunities
7. ✅ Deploy to production
8. ✅ Monitor Firebase usage

## Support Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

**Setup Time**: ~30 minutes
**Support**: See README.md for more information
