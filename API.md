# API Reference - NusaLink

Complete API documentation for NusaLink backend functions and Firestore operations.

## Table of Contents

- [Authentication Functions](#authentication-functions)
- [User Management](#user-management)
- [Organization Functions](#organization-functions)
- [Connection Requests](#connection-requests)
- [Opportunities](#opportunities)
- [Admin Functions](#admin-functions)
- [Database Schema](#database-schema)
- [Error Handling](#error-handling)

## Authentication Functions

### registerUser

Register a new user with email and password.

```typescript
registerUser(email: string, password: string, name: string): Promise<User>
```

**Parameters:**
- `email` (string): User email address
- `password` (string): User password (min 6 characters)
- `name` (string): User full name

**Returns:** Firebase User object with additional profile data

**Example:**
```typescript
import { registerUser } from './firebase';

try {
  const user = await registerUser('user@example.com', 'password123', 'John Doe');
  console.log('User registered:', user.uid);
} catch (error) {
  console.error('Registration failed:', error.message);
}
```

**Errors:**
- `auth/email-already-in-use` - Email is already registered
- `auth/weak-password` - Password is too weak
- `auth/invalid-email` - Email format is invalid

---

### loginUser

Login user with email and password.

```typescript
loginUser(email: string, password: string): Promise<User>
```

**Parameters:**
- `email` (string): User email
- `password` (string): User password

**Returns:** Firebase User object

**Example:**
```typescript
import { loginUser } from './firebase';

const user = await loginUser('user@example.com', 'password123');
console.log('Logged in:', user.email);
```

**Errors:**
- `auth/user-not-found` - No user with this email
- `auth/wrong-password` - Incorrect password
- `auth/invalid-email` - Invalid email format

---

### loginWithGoogle

Login user using Google OAuth.

```typescript
loginWithGoogle(): Promise<User>
```

**Returns:** Firebase User object

**Example:**
```typescript
import { loginWithGoogle } from './firebase';

const user = await loginWithGoogle();
console.log('Google login:', user.displayName);
```

---

### logoutUser

Logout current user.

```typescript
logoutUser(): Promise<void>
```

**Example:**
```typescript
import { logoutUser } from './firebase';

await logoutUser();
console.log('User logged out');
```

---

## User Management

### createOrUpdateUserProfile

Create or update user profile information.

```typescript
createOrUpdateUserProfile(
  userId: string,
  email: string,
  userData: Partial<User>
): Promise<void>
```

**Parameters:**
- `userId` (string): Firebase user ID
- `email` (string): User email
- `userData` (object): Additional user data

**Example:**
```typescript
await createOrUpdateUserProfile(uid, email, {
  name: 'John Doe',
  role: 'user',
  profilePicture: 'url-to-picture'
});
```

---

### getUserProfile

Get current user's profile.

```typescript
getUserProfile(userId: string): Promise<User>
```

**Parameters:**
- `userId` (string): Firebase user ID

**Returns:** User profile object

**Example:**
```typescript
const profile = await getUserProfile(uid);
console.log(profile.name, profile.email);
```

---

### updateUserRole

Update user role (admin only).

```typescript
updateUserRole(userId: string, newRole: UserRole): Promise<void>
```

**Parameters:**
- `userId` (string): User to update
- `newRole` (UserRole): New role ('user' | 'admin' | 'super-admin')

**Example:**
```typescript
await updateUserRole(userId, 'admin');
```

---

### getAllUsers

Get all users (admin only).

```typescript
getAllUsers(): Promise<User[]>
```

**Returns:** Array of user profiles

**Example:**
```typescript
const users = await getAllUsers();
console.log(`Total users: ${users.length}`);
```

---

## Organization Functions

### createOrganization

Submit new organization for approval.

```typescript
createOrganization(orgData: Organization): Promise<string>
```

**Parameters:**
```typescript
interface Organization {
  name: string;
  type: 'Startup' | 'SME' | 'Enterprise' | 'NGO';
  country: string;
  sector: string;
  offerings: string;
  needs: string;
  contactEmail: string;
  documentURLs?: string[];
  status: 'pending' | 'approved' | 'rejected';
}
```

**Returns:** Organization ID

**Example:**
```typescript
const orgData = {
  name: 'TechCorp',
  type: 'Startup',
  country: 'Singapore',
  sector: 'Technology',
  offerings: 'Software solutions',
  needs: 'Funding',
  contactEmail: 'contact@techcorp.com'
};

const orgId = await createOrganization(orgData);
console.log('Organization created:', orgId);
```

---

### getOrganizationById

Get organization details by ID.

```typescript
getOrganizationById(orgId: string): Promise<Organization>
```

**Parameters:**
- `orgId` (string): Organization ID

**Returns:** Organization object

**Example:**
```typescript
const org = await getOrganizationById(orgId);
console.log(org.name, org.status);
```

---

### getApprovedOrganizations

Get all approved organizations.

```typescript
getApprovedOrganizations(): Promise<Organization[]>
```

**Returns:** Array of approved organizations

**Example:**
```typescript
const orgs = await getApprovedOrganizations();
console.log(`Found ${orgs.length} organizations`);
```

---

### getOrganizationByUser

Get organizations associated with user.

```typescript
getOrganizationByUser(userId: string): Promise<Organization[]>
```

**Parameters:**
- `userId` (string): User ID

**Returns:** Array of user's organizations

**Example:**
```typescript
const myOrgs = await getOrganizationByUser(uid);
orgs.forEach(org => console.log(org.name, org.status));
```

---

### updateOrganization

Update organization details.

```typescript
updateOrganization(
  orgId: string,
  updates: Partial<Organization>
): Promise<void>
```

**Parameters:**
- `orgId` (string): Organization ID
- `updates` (object): Fields to update

**Example:**
```typescript
await updateOrganization(orgId, {
  status: 'approved',
  offerings: 'Updated offerings'
});
```

---

### deleteOrganization

Delete organization (admin only).

```typescript
deleteOrganization(orgId: string): Promise<void>
```

**Parameters:**
- `orgId` (string): Organization ID

**Example:**
```typescript
await deleteOrganization(orgId);
```

---

## Connection Requests

### submitConnectionRequest

Send connection request to organization.

```typescript
submitConnectionRequest(
  fromUserId: string,
  toOrgId: string,
  message: string
): Promise<string>
```

**Parameters:**
- `fromUserId` (string): Requesting user ID
- `toOrgId` (string): Target organization ID
- `message` (string): Request message

**Returns:** Request ID

**Example:**
```typescript
const requestId = await submitConnectionRequest(uid, orgId, 'I would like to connect');
console.log('Request sent:', requestId);
```

---

### getConnectionRequestsForUser

Get outgoing requests from user.

```typescript
getConnectionRequestsForUser(userId: string): Promise<ConnectionRequest[]>
```

**Parameters:**
- `userId` (string): User ID

**Returns:** Array of connection requests

**Example:**
```typescript
const requests = await getConnectionRequestsForUser(uid);
requests.forEach(req => console.log(req.status));
```

---

### getIncomingConnectionRequestsForOrg

Get incoming requests for organization.

```typescript
getIncomingConnectionRequestsForOrg(
  orgId: string
): Promise<ConnectionRequest[]>
```

**Parameters:**
- `orgId` (string): Organization ID

**Returns:** Array of incoming requests

**Example:**
```typescript
const incomingRequests = await getIncomingConnectionRequestsForOrg(orgId);
console.log(`${incomingRequests.length} pending requests`);
```

---

### updateConnectionRequest

Update request status.

```typescript
updateConnectionRequest(
  requestId: string,
  status: 'pending' | 'accepted' | 'rejected',
  notes?: string
): Promise<void>
```

**Parameters:**
- `requestId` (string): Request ID
- `status` (string): New status
- `notes` (string, optional): Additional notes

**Example:**
```typescript
await updateConnectionRequest(requestId, 'accepted', 'Happy to connect!');
```

---

### checkDuplicateRequest

Check if request already exists.

```typescript
checkDuplicateRequest(
  fromUserId: string,
  toOrgId: string
): Promise<ConnectionRequest | null>
```

**Parameters:**
- `fromUserId` (string): Requesting user ID
- `toOrgId` (string): Target organization ID

**Returns:** Existing request or null

**Example:**
```typescript
const existing = await checkDuplicateRequest(uid, orgId);
if (existing) {
  console.log('Request already exists:', existing.status);
}
```

---

## Opportunities

### createOpportunity

Post new business opportunity.

```typescript
createOpportunity(opportunityData: Opportunity): Promise<string>
```

**Parameters:**
```typescript
interface Opportunity {
  title: string;
  description: string;
  category: string;
  organizationId: string;
}
```

**Returns:** Opportunity ID

**Example:**
```typescript
const oppId = await createOpportunity({
  title: 'Investment Opportunity',
  description: 'Seeking Series A funding',
  category: 'Funding',
  organizationId: orgId
});
```

---

### getOpportunities

Get all opportunities with optional filters.

```typescript
getOpportunities(filters?: OpportunityFilters): Promise<Opportunity[]>
```

**Parameters:**
```typescript
interface OpportunityFilters {
  category?: string;
  organizationId?: string;
}
```

**Returns:** Array of opportunities

**Example:**
```typescript
const opportunities = await getOpportunities({ category: 'Funding' });
console.log(`Found ${opportunities.length} opportunities`);
```

---

## Admin Functions

### getAllConnectionRequests

Get all connection requests (admin only).

```typescript
getAllConnectionRequests(): Promise<ConnectionRequest[]>
```

**Returns:** Array of all requests

**Example:**
```typescript
const allRequests = await getAllConnectionRequests();
console.log(`Total requests: ${allRequests.length}`);
```

---

### getAllOrganizationSubmissions

Get all organization submissions (admin only).

```typescript
getAllOrganizationSubmissions(): Promise<Organization[]>
```

**Returns:** Array of submissions

**Example:**
```typescript
const submissions = await getAllOrganizationSubmissions();
const pending = submissions.filter(s => s.status === 'pending');
console.log(`Pending submissions: ${pending.length}`);
```

---

### getUserPendingOrganizations

Get pending organizations for user.

```typescript
getUserPendingOrganizations(userId: string): Promise<Organization[]>
```

**Parameters:**
- `userId` (string): User ID

**Returns:** Array of pending organizations

**Example:**
```typescript
const pending = await getUserPendingOrganizations(uid);
console.log('Your pending submissions:', pending);
```

---

## Database Schema

### Users Collection

```firestore
users/{userId}
{
  email: string                    // User email
  name: string                     // Full name
  role: 'user' | 'admin' | 'super-admin'
  organizationId: string          // Associated organization
  profilePicture: string          // URL to profile image
  createdAt: timestamp            // Account creation date
  emailVerified: boolean          // Email verification status
  lastLogin: timestamp            // Last login time
}
```

---

### Organizations Collection

```firestore
organizations/{orgId}
{
  id: string                                              // Document ID
  name: string                                            // Organization name
  type: 'Startup' | 'SME' | 'Enterprise' | 'NGO'         // Organization type
  country: string                                         // Country/Region
  sector: string                                          // Industry sector
  offerings: string                                       // What they offer
  needs: string                                           // What they need
  status: 'pending' | 'approved' | 'rejected' | 'suspended' // Approval status
  userId: string                                          // Owner user ID
  createdAt: timestamp                                    // Submission date
  updatedAt: timestamp                                    // Last update
  contactEmail: string                                    // Contact email
  documentURLs: string[]                                  // Document URLs
}
```

---

### Connection Requests Collection

```firestore
connection_requests/{requestId}
{
  id: string                              // Document ID
  fromUserId: string                      // Requesting user
  toOrgId: string                         // Target organization
  status: 'pending' | 'accepted' | 'rejected'  // Request status
  message: string                         // Request message
  notes: string                           // Admin/response notes
  createdAt: timestamp                    // Request date
  updatedAt: timestamp                    // Last update
}
```

---

### Opportunities Collection

```firestore
opportunities/{oppId}
{
  id: string                    // Document ID
  title: string                 // Opportunity title
  description: string           // Full description
  category: string              // Opportunity category
  postedBy: string              // User who posted
  organizationId: string        // Organization ID
  createdAt: timestamp          // Posted date
  attachments: string[]         // Document URLs
}
```

---

## Error Handling

### Error Types

All functions may throw errors in these categories:

**Authentication Errors**
```
auth/invalid-email
auth/user-disabled
auth/user-not-found
auth/wrong-password
auth/email-already-in-use
auth/weak-password
```

**Firestore Errors**
```
permission-denied
not-found
already-exists
invalid-argument
failed-precondition
unavailable
```

**Custom Errors**
```
organization/not-found
organization/already-approved
request/duplicate
request/not-found
user/unauthorized
```

---

### Error Handling Pattern

```typescript
import { submitConnectionRequest } from './firebase';

try {
  const requestId = await submitConnectionRequest(uid, orgId, message);
  console.log('Success:', requestId);
} catch (error: any) {
  if (error.code === 'request/duplicate') {
    console.log('Request already exists');
  } else if (error.message.includes('permission')) {
    console.log('Not authorized');
  } else {
    console.error('Unknown error:', error.message);
  }
}
```

---

## Rate Limiting

Current implementation has no rate limiting. Recommended for production:

- **Authentication**: Max 5 attempts per minute
- **Connection Requests**: Max 10 per hour per user
- **Organization Submissions**: Max 3 per user
- **API Calls**: Max 100 requests per minute

---

## Testing

### Test Accounts

```
Email: test@example.com
Password: TestPassword123!
Role: user

Email: admin@example.com
Password: AdminPassword123!
Role: admin
```

### API Test Examples

See `TESTING.md` for comprehensive testing guide.

---

## Pagination

Some endpoints support pagination (coming soon):

```typescript
interface PaginationOptions {
  limit?: number;      // Max results (default: 20)
  offset?: number;     // Skip records (default: 0)
}
```

---

## Versioning

- **Current API Version**: 1.0.0
- **Last Updated**: 2026-05-02
- **Status**: Stable

---

## Support

For questions or issues:
1. Check README.md for overview
2. Review SETUP.md for setup issues
3. See TESTING.md for testing guide
4. Open an issue on GitHub

---

**Documentation Version**: 1.0.0
**Last Updated**: 2026-05-02
