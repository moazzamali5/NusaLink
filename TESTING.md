# Testing Guide - NusaLink

Comprehensive testing guide for NusaLink features and functionality.

## Testing Approach

This guide covers:
- Manual testing procedures
- Test scenarios
- Test accounts
- Verification checklist
- Troubleshooting

## Test Accounts

### User Account
```
Email: testuser@example.com
Password: TestPassword123!
Role: user
Status: Email verified
```

### Admin Account
```
Email: admin@example.com
Password: AdminPassword123!
Role: admin
Status: Email verified
```

### Test Organization
```
Name: Test Organization
Type: Startup
Country: Singapore
Sector: Technology
Status: Approved
```

## Testing Sections

### 1. Authentication Testing

#### 1.1 User Registration
- [ ] Navigate to signup page
- [ ] Enter valid email
- [ ] Enter strong password (min 8 chars, uppercase, number, special char)
- [ ] Click signup
- [ ] Check email for verification link
- [ ] Click verification link
- [ ] Should redirect to dashboard
- [ ] Profile should show verified status

**Expected Result**: User account created, email verified, redirected to dashboard

---

#### 1.2 User Login
- [ ] Navigate to login page
- [ ] Enter correct credentials
- [ ] Click login
- [ ] Should redirect to dashboard
- [ ] Navigation should show username

**Expected Result**: Logged in successfully, dashboard visible

---

#### 1.3 Google OAuth
- [ ] Click "Sign in with Google" button
- [ ] Select Google account
- [ ] Authorize NusaLink
- [ ] Should create user and login
- [ ] Check users collection in Firestore

**Expected Result**: Google account linked, user created, logged in

---

#### 1.4 Email Verification Reminder
- [ ] Login with unverified account
- [ ] Should see email verification reminder banner
- [ ] Click "Verify Email" button
- [ ] Check email for link
- [ ] Click link
- [ ] Banner should disappear

**Expected Result**: Reminder appears, email verification works

---

#### 1.5 Logout
- [ ] Click logout button
- [ ] Should redirect to login page
- [ ] Authentication context should be cleared
- [ ] LocalStorage should be cleared

**Expected Result**: User logged out, session cleared

---

### 2. Organization Management Testing

#### 2.1 Create Organization
- [ ] Go to Profile page
- [ ] Fill in organization form:
  - [x] Name: "Test Company"
  - [x] Type: "Startup"
  - [x] Country: "Brunei"
  - [x] Sector: "Technology"
  - [x] Offerings: "Software services"
  - [x] Needs: "Funding"
- [ ] Upload document (PDF/DOC)
- [ ] Click "Submit Organization"
- [ ] Should see success message
- [ ] Status should show "Pending"

**Expected Result**: Organization submitted, status shows pending

---

#### 2.2 View Organization Status
- [ ] Go to Profile page
- [ ] See submission history
- [ ] Status should be "Pending"
- [ ] Timestamp should show submission time
- [ ] Approved org banner (if approved)

**Expected Result**: Organization status visible, details correct

---

#### 2.3 Admin Approval
- [ ] Login as admin
- [ ] Go to Admin Dashboard
- [ ] Click "Organizations" tab
- [ ] See pending organizations
- [ ] Click organization to view details
- [ ] Click "Approve"
- [ ] Status should update to "Approved"

**Expected Result**: Organization approved, status updated in Firestore

---

#### 2.4 Admin Rejection
- [ ] Login as admin
- [ ] Go to Admin Dashboard
- [ ] Click "Organizations" tab
- [ ] Click organization
- [ ] Enter rejection reason
- [ ] Click "Reject"
- [ ] Status should update to "Rejected"

**Expected Result**: Organization rejected, user notified

---

### 3. Directory Discovery Testing

#### 3.1 Browse Directory
- [ ] Login as user
- [ ] Go to Directory page
- [ ] Should see list of approved organizations
- [ ] Should see organization cards with details

**Expected Result**: Directory loads, approved organizations visible

---

#### 3.2 Search Organizations
- [ ] Go to Directory page
- [ ] Enter search term in search box
- [ ] Should filter organizations by name
- [ ] Clear search
- [ ] Should show all approved organizations

**Expected Result**: Search works correctly

---

#### 3.3 Filter by Sector
- [ ] Go to Directory page
- [ ] Select sector from filter
- [ ] Should show only that sector
- [ ] Change sector
- [ ] Should update list

**Expected Result**: Filtering works correctly

---

#### 3.4 View Organization Details
- [ ] Click on organization card
- [ ] Should see detailed modal with:
  - [x] Organization name
  - [x] Type and sector
  - [x] Offerings and needs
  - [x] Contact email
  - [x] Country
- [ ] Close modal (X button or outside click)

**Expected Result**: Modal shows all details, closes properly

---

#### 3.5 Request Introduction
- [ ] Click on organization
- [ ] Click "Request Introduction" button
- [ ] Enter custom message
- [ ] Click "Send Request"
- [ ] Should show success message

**Expected Result**: Connection request submitted

---

### 4. Connection Requests Testing

#### 4.1 Send Request
- [ ] Go to Directory
- [ ] Select organization
- [ ] Enter message
- [ ] Click "Request Introduction"
- [ ] Navigate to Connection Requests page
- [ ] Should see request in "Outgoing" tab
- [ ] Status should be "Pending"

**Expected Result**: Request appears in outgoing list

---

#### 4.2 Duplicate Request Prevention
- [ ] Try to send request to same organization
- [ ] Should show error: "Request already exists"
- [ ] Cannot create duplicate

**Expected Result**: Duplicate request prevented

---

#### 4.3 Accept Request
- [ ] Login as different user from target organization
- [ ] Go to Connection Requests
- [ ] Click "Incoming" tab
- [ ] See pending requests
- [ ] Click "Accept"
- [ ] Status should change to "Accepted"
- [ ] View connection details

**Expected Result**: Request accepted, status updated

---

#### 4.4 Reject Request
- [ ] Go to Connection Requests
- [ ] Click "Incoming" tab
- [ ] Click "Reject"
- [ ] Enter rejection reason
- [ ] Status should change to "Rejected"

**Expected Result**: Request rejected, status updated

---

#### 4.5 View Request History
- [ ] Go to Connection Requests
- [ ] Both tabs should show request history
- [ ] Should see timestamps and notes
- [ ] Sorting should work

**Expected Result**: Request history visible and accurate

---

### 5. Admin Dashboard Testing

#### 5.1 Dashboard Overview
- [ ] Login as admin
- [ ] Go to Admin Dashboard
- [ ] Should see statistics:
  - [x] Total organizations count
  - [x] Approved count
  - [x] Pending count
  - [x] Rejected count
- [ ] Should see tabs:
  - [x] Organizations
  - [x] Connection Requests

**Expected Result**: Dashboard loads with all stats

---

#### 5.2 Organization Review
- [ ] Click "Organizations" tab
- [ ] See pending organizations
- [ ] Click organization to view
- [ ] Should see all submitted details
- [ ] Can approve or reject

**Expected Result**: Organization details visible, actions work

---

#### 5.3 Request Moderation
- [ ] Click "Connection Requests" tab
- [ ] See all requests with status
- [ ] Can filter by status
- [ ] Can view request details
- [ ] Can approve/reject requests

**Expected Result**: Request management works

---

### 6. Opportunities Testing

#### 6.1 Create Opportunity
- [ ] Go to Opportunities page
- [ ] Click "Create Opportunity" or expand form
- [ ] Fill in:
  - [x] Title
  - [x] Description
  - [x] Category
- [ ] Click "Post Opportunity"
- [ ] Should see success message
- [ ] Opportunity appears in list

**Expected Result**: Opportunity posted successfully

---

#### 6.2 View Opportunities
- [ ] Go to Opportunities page
- [ ] Should see list of all opportunities
- [ ] Each should show:
  - [x] Title
  - [x] Description
  - [x] Posted by (organization)
  - [x] Category

**Expected Result**: Opportunities display correctly

---

#### 6.3 Filter Opportunities
- [ ] Select category filter
- [ ] List should filter
- [ ] Change category
- [ ] List updates

**Expected Result**: Filtering works

---

### 7. Document Upload Testing

#### 7.1 Upload Document
- [ ] Go to Profile page
- [ ] In organization form, click file upload
- [ ] Select PDF file (< 10MB)
- [ ] File should appear in list
- [ ] Upload status should show

**Expected Result**: Document uploads successfully

---

#### 7.2 Multiple Documents
- [ ] Upload multiple files
- [ ] All should appear in list
- [ ] Can delete individual files
- [ ] Count should update

**Expected Result**: Multiple uploads work

---

#### 7.3 File Size Validation
- [ ] Try to upload file > 10MB
- [ ] Should show error
- [ ] Upload should be prevented

**Expected Result**: Size validation works

---

### 8. Responsive Design Testing

#### 8.1 Desktop View
- [ ] Open on desktop (1920px+)
- [ ] All elements visible
- [ ] Layout clean
- [ ] No overflow

**Expected Result**: Desktop layout works

---

#### 8.2 Tablet View
- [ ] Resize to tablet (768px)
- [ ] Navigation adapts
- [ ] Content readable
- [ ] Touch targets appropriate

**Expected Result**: Tablet layout works

---

#### 8.3 Mobile View
- [ ] Resize to mobile (375px)
- [ ] Mobile menu works
- [ ] Content stacked
- [ ] Touch-friendly buttons

**Expected Result**: Mobile layout works

---

### 9. Performance Testing

#### 9.1 Load Time
- [ ] Open app
- [ ] Check network tab
- [ ] Should load < 3 seconds
- [ ] No long-running tasks

**Expected Result**: Fast load time

---

#### 9.2 Navigation Speed
- [ ] Navigate between pages
- [ ] Should respond instantly
- [ ] No lagging

**Expected Result**: Smooth navigation

---

#### 9.3 Data Loading
- [ ] Load directory with many orgs
- [ ] Should display smoothly
- [ ] No freezing

**Expected Result**: Handles data well

---

### 10. Error Handling Testing

#### 10.1 Invalid Credentials
- [ ] Try login with wrong password
- [ ] Should show error message
- [ ] Not locked out

**Expected Result**: Error handled gracefully

---

#### 10.2 Network Error
- [ ] Disable network
- [ ] Try to load data
- [ ] Should show error message
- [ ] Can retry

**Expected Result**: Network errors handled

---

#### 10.3 Form Validation
- [ ] Try to submit empty form
- [ ] Should show validation errors
- [ ] Fields highlighted
- [ ] Cannot submit

**Expected Result**: Validation works

---

## Automation Checklist

- [ ] Unit tests for components
- [ ] Integration tests for features
- [ ] E2E tests for user workflows
- [ ] Performance tests
- [ ] Security tests

## Manual Test Execution

### Quick Test Flow (15 minutes)

1. **Signup** (2 min)
   - Create new account
   - Verify email
   - Check profile

2. **Directory** (3 min)
   - Browse organizations
   - Search
   - View details

3. **Connection** (5 min)
   - Send request
   - Check request list
   - Admin approval

4. **Opportunities** (3 min)
   - Post opportunity
   - View list
   - Filter

5. **Admin** (2 min)
   - View dashboard
   - Check stats
   - Review requests

### Complete Test Flow (1 hour)

Run all sections in order:
1. Authentication (10 min)
2. Organizations (15 min)
3. Directory (10 min)
4. Connections (10 min)
5. Admin (10 min)
6. Opportunities (5 min)

## Sign-Off

After testing, verify:

- [ ] All features working
- [ ] No console errors
- [ ] Firestore data correct
- [ ] UI responsive
- [ ] Performance acceptable
- [ ] No security issues

## Test Results Template

```markdown
## Test Run - [Date]

### Results
- **Tester**: [Name]
- **Date**: [Date]
- **Duration**: [Time]
- **Build**: [Version]
- **Status**: ✅ PASS / ⚠️ PARTIAL / ❌ FAIL

### Issues Found
1. [Issue 1]
2. [Issue 2]

### Notes
[Any additional notes]

### Sign-Off
Approved by: [Name]
Date: [Date]
```

---

**Testing Guide Version**: 1.0.0
**Last Updated**: 2026-05-02
**Estimated Time**: 1 hour for complete test
