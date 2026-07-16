# NusaLink - Business Network Platform

NusaLink is a comprehensive business networking platform designed to connect organizations in the Asia-Pacific region. It facilitates organization discovery, business opportunity sharing, and professional connections.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Environment Setup](#environment-setup)
- [Available Scripts](#available-scripts)
- [User Workflows](#user-workflows)
- [Admin Features](#admin-features)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Features

### 🎯 Core Features

#### Authentication & Authorization
- Email/Password registration and login
- Google OAuth integration
- Role-based access control (User, Admin, Super-Admin)
- Email verification system
- Profile management

#### Organization Management
- Organization onboarding with detailed profiles
- Multi-status tracking (Pending, Approved, Rejected, Under Review, Suspended)
- Document upload support (up to 10MB per file)
- Organization directory with search and filters
- Sector and type categorization

#### Directory Discovery
- Browse approved organizations
- Search by name, sector, country
- View detailed organization profiles
- Request introductions with custom messages
- Duplicate request prevention

#### Connection Management
- Send connection requests to organizations
- Incoming request management
- Request status tracking (Pending, Accepted, Rejected)
- Request history and notes

#### Opportunities Marketplace
- Post business opportunities
- Browse opportunities by category
- Opportunity filtering
- Real-time updates

#### Admin Dashboard
- Organization submission reviews
- Request moderation and approval
- Statistics and analytics
- Admin user management
- Bulk actions support

### 🔒 Security Features
- Firebase Authentication & Authorization
- Firestore security rules
- Input validation and sanitization
- Role-based access control
- XSS protection

## Tech Stack

### Frontend
- **React 19** - UI library with latest features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **CSS3** - Modern styling with gradients and flexbox

### Backend & Database
- **Firebase Authentication** - User authentication
- **Firestore** - Real-time database
- **Firebase Storage** - Document storage

### Development Tools
- **ESLint** - Code quality
- **Prettier** - Code formatting
- **TypeScript Compiler** - Type checking

## Project Structure

```
NusaLink/
├── frontend/                    # React frontend application
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── AdminGuard.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   └── ...
│   │   ├── pages/              # Page components
│   │   │   ├── LandingPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── SignupPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── DirectoryPage.tsx
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── ConnectionRequestsPage.tsx
│   │   │   ├── OpportunitiesPage.tsx
│   │   │   └── ...
│   │   ├── context/            # React context
│   │   │   └── AuthContext.tsx
│   │   ├── styles/             # Global styles
│   │   │   └── styles.css
│   │   ├── firebase.ts         # Firebase configuration & functions
│   │   ├── App.tsx             # Main app component
│   │   └── index.html          # Entry HTML
│   ├── public/                 # Static assets
│   ├── dist/                   # Build output
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── .env.example            # Environment variables template
├── web/                        # Static website
├── extract_pdfs.py            # PDF text extraction utility
└── README.md                  # This file
```

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.x (for PDF extraction)
- Git
- A Firebase project

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/nusalink.git
   cd NusaLink
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your Firebase credentials.

4. **Start development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   ```

## Environment Setup

### Firebase Configuration

1. Create a new Firebase project at [firebase.google.com](https://firebase.google.com)

2. Enable these services:
   - Authentication (Email/Password, Google OAuth)
   - Firestore Database
   - Storage
   - Cloud Functions (optional)

3. Get your Firebase credentials from Project Settings

4. Create `.env.local` file in `frontend/` directory:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

### Firestore Database Setup

Create the following collections in Firestore:

- **users** - User profiles and roles
  ```
  Fields: email, name, role, organizationId, profilePicture, createdAt, emailVerified
  ```

- **organizations** - Organization data
  ```
  Fields: id, name, type, country, sector, offerings, needs, status, userId, createdAt, documents, contactEmail
  ```

- **connection_requests** - Connection request tracking
  ```
  Fields: id, fromUserId, toOrgId, status, message, createdAt, updatedAt
  ```

- **opportunities** - Business opportunities
  ```
  Fields: id, title, description, category, postedBy, createdAt, organizationId, attachments
  ```

## Available Scripts

### `npm run dev`
Starts the development server with hot module replacement.

### `npm run build`
Builds the project for production with TypeScript checking.

### `npm run preview`
Previews the production build locally.

### `npm run lint`
Runs ESLint to check code quality.

## User Workflows

### 1. New User Registration
```
Sign Up (email/password or Google) 
  → Email Verification 
  → Profile Setup 
  → Organization Submission 
  → Admin Review 
  → Approved/Rejected Status
```

### 2. Organization Discovery
```
Browse Directory 
  → Search/Filter Organizations 
  → View Organization Profile 
  → Send Connection Request 
  → Track Request Status
```

### 3. Business Networking
```
Browse Opportunities 
  → Post Opportunity 
  → Connect with Organizations 
  → Manage Relationships 
  → Collaborate
```

### 4. Connection Management
```
Send Request 
  → Wait for Response 
  → Accept/Reject Incoming 
  → View Connection Details 
  → Update Status
```

## Admin Features

### Dashboard Capabilities
- **Organization Management**
  - View pending submissions
  - Approve/Reject organizations
  - View submission details
  - Manage organization status

- **Request Moderation**
  - View all connection requests
  - Approve/Reject requests
  - Add notes/comments
  - Filter by status

- **Statistics**
  - Total organizations count
  - Approved/Pending/Rejected breakdown
  - User growth metrics
  - Request analytics

- **User Management**
  - Promote/Demote users
  - View user details
  - Manage roles

## API Documentation

### Authentication

#### Register User
```typescript
registerUser(email: string, password: string, name: string): Promise<User>
```

#### Login
```typescript
loginUser(email: string, password: string): Promise<User>
```

#### Google OAuth
```typescript
loginWithGoogle(): Promise<User>
```

### Organization Operations

#### Create Organization
```typescript
createOrganization(orgData: Organization): Promise<string>
```

#### Get Organizations
```typescript
getApprovedOrganizations(): Promise<Organization[]>
getOrganizationByUser(userId: string): Promise<Organization[]>
```

#### Update Organization
```typescript
updateOrganization(orgId: string, updates: Partial<Organization>): Promise<void>
```

### Connection Requests

#### Submit Request
```typescript
submitConnectionRequest(fromUserId: string, toOrgId: string, message: string): Promise<string>
```

#### Get Requests
```typescript
getConnectionRequestsForUser(userId: string): Promise<ConnectionRequest[]>
getIncomingConnectionRequestsForOrg(orgId: string): Promise<ConnectionRequest[]>
```

#### Update Request Status
```typescript
updateConnectionRequest(requestId: string, status: RequestStatus, notes?: string): Promise<void>
```

### Opportunities

#### Create Opportunity
```typescript
createOpportunity(opportunityData: Opportunity): Promise<string>
```

#### Get Opportunities
```typescript
getOpportunities(filters?: OpportunityFilters): Promise<Opportunity[]>
```

## Deployment

### Deploy to Netlify

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify**
   - Visit netlify.com and sign in
   - Click "New site from Git"
   - Select your repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`

3. **Add Environment Variables**
   - In Netlify dashboard, go to Site Settings → Build & Deploy → Environment
   - Add all variables from `.env.local`

4. **Deploy**
   - Push to main branch to auto-deploy
   - Monitor deployment at Netlify dashboard

### Environment Variables for Production
Ensure these are set in your hosting platform:
```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
VITE_FIREBASE_MEASUREMENT_ID
VITE_ADMIN_SECRET
VITE_ENVIRONMENT=production
```

## Troubleshooting

### Common Issues

#### Firebase Authentication Errors
- **Issue**: "auth/invalid-api-key"
- **Solution**: Check Firebase API key in .env.local matches project settings

#### Firestore Permission Denied
- **Issue**: "Permission denied" errors in console
- **Solution**: Check Firestore security rules are properly configured

#### Build Fails with TypeScript Errors
- **Issue**: "Property does not exist on type"
- **Solution**: Run `npm run build` to see full errors, check interface definitions

#### PDF Extraction Fails
- **Issue**: "ModuleNotFoundError: No module named 'pymupdf'"
- **Solution**: Install PyMuPDF: `pip install PyMuPDF`

#### Vite Bundle Size Warning
- **Issue**: "Some chunks are larger than 500 kB"
- **Solution**: Consider code splitting or lazy loading routes (non-critical for MVP)

#### Styles Not Loading
- **Issue**: CSS not applied in production
- **Solution**: Check CSS import paths and Vite config

## Performance Optimization

### Current Optimizations
- ✅ Lazy loading with React Suspense
- ✅ Optimized bundle with Vite
- ✅ CSS optimized with gzip
- ✅ Firebase indexes for query optimization

### Recommendations for Scale
1. Implement pagination for large lists
2. Add caching layer (Redis)
3. Use Firebase Cloud Functions for server-side operations
4. Implement CDN for static assets
5. Add database indexing for frequently queried fields

## Security Considerations

### Current Security
- ✅ HTTPS only with Firebase
- ✅ Role-based access control
- ✅ Input validation on all forms
- ✅ Email verification required
- ✅ Admin secret for role assignment

### Recommended Enhancements
1. Add rate limiting on API calls
2. Implement CSRF protection
3. Add audit logging
4. Implement 2FA for admin accounts
5. Regular security audits

## Contributing

1. Create a feature branch: `git checkout -b feature/feature-name`
2. Make your changes and commit: `git commit -am 'Add new feature'`
3. Push to the branch: `git push origin feature/feature-name`
4. Submit a pull request

## Support

For issues or questions:
1. Check this README and troubleshooting section
2. Review Firebase documentation
3. Check React and Vite documentation
4. Open an issue on GitHub

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Version History

### v1.0.0 (Current)
- ✅ Complete authentication system
- ✅ Organization management and directory
- ✅ Connection request system
- ✅ Admin dashboard
- ✅ Opportunities marketplace
- ✅ Document upload
- ✅ Email verification
- ✅ Role-based access control
- ✅ Production build

## Roadmap

### Future Features
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] In-app messaging
- [ ] Video calls integration
- [ ] Mobile app (React Native)
- [ ] Machine learning recommendations
- [ ] Blockchain for trust verification
- [ ] API for third-party integration
- [ ] Multi-language support
- [ ] Accessibility improvements

---

**Last Updated**: May 2, 2026
**Version**: 1.0.0
**Status**: Production Ready ✅
