import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification
} from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, getDocs, query, where, updateDoc, getDoc, orderBy, deleteDoc, serverTimestamp, limit } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBqssE_CscVILCRCxh3gpCspyO5DNc9awQ',
  authDomain: 'nusalink-9b251.firebaseapp.com',
  projectId: 'nusalink-9b251',
  storageBucket: 'nusalink-9b251.firebasestorage.app',
  messagingSenderId: '1077356715807',
  appId: '1:1077356715807:web:e3d7add55d062dbede1a2a',
  measurementId: 'G-ND3YCKFK8B'
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const firestore = getFirestore(app);

export type UserRole = 'user' | 'admin' | 'super-admin';
const ADMIN_SECRET = 'YOUR_ADMIN_SECRET';

export async function registerUser(email: string, password: string, name: string) {
  const credentials = await createUserWithEmailAndPassword(auth, email, password);
  const user = credentials.user;

  await createOrUpdateUserProfile(user.uid, user.email, { name });

  if (!user.emailVerified) {
    await sendEmailVerification(user);
  }

  return user;
}

export async function getAllUsers() {
  const q = query(collection(firestore, 'users'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function updateUserRole(userId: string, newRole: UserRole) {
  const userRef = doc(firestore, 'users', userId);
  await updateDoc(userRef, { role: newRole, updatedAt: new Date().toISOString() });
}

export async function loginUser(email: string, password: string) {
  const credentials = await signInWithEmailAndPassword(auth, email, password);
  const user = credentials.user;
  try {
    await ensureUserDocument(user);
  } catch (err) {
    console.warn('Could not ensure user document on login:', err);
  }
  return user;
}

export async function loginWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const credentials = await signInWithPopup(auth, provider);

  const user = credentials.user;
  await ensureUserDocument(user);

  if (!user.emailVerified) {
    await sendEmailVerification(user);
  }

  return user;
}

export async function createOrUpdateUserProfile(uid: string, email: string | null, userData?: { name?: string }) {
  const userRef = doc(firestore, 'users', uid);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists()) {
    if (email) {
      const usersCollection = collection(firestore, 'users');
      const q = query(usersCollection, where('email', '==', email));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        const existingDoc = snapshot.docs[0];
        const existingData = existingDoc.data();

        await setDoc(userRef, {
          ...existingData,
          uid,
          updatedAt: serverTimestamp(),
        }, { merge: true });

        await deleteDoc(existingDoc.ref);
        return { ...existingData, uid };
      }
    }

    const role: UserRole = email === 'moazzamaligujjar5@gmail.com' ? 'super-admin' : 'user';
    const record = {
      email,
      name: userData?.name || '',
      role,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      emailVerified: false,
    };

    await setDoc(userRef, record, { merge: true });
    return { ...record, uid };
  }

  const existingData = userDoc.data() as any;
  return { ...existingData, uid };
}

export async function getUserRole(uid: string, email: string | null) {
  const userDocByUid = await getDoc(doc(firestore, 'users', uid));
  if (userDocByUid.exists()) {
    return (userDocByUid.data() as any).role as UserRole;
  }

  if (email) {
    const usersCollection = collection(firestore, 'users');
    const q = query(usersCollection, where('email', '==', email));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return (snapshot.docs[0].data() as any).role as UserRole;
    }
  }

  return 'user';
}

export async function ensureUserDocument(user: any) {
  const profile = await createOrUpdateUserProfile(user.uid, user.email, { name: user.displayName || '' });
  return profile;
}

export interface OpportunityDoc {
  title: string;
  description: string;
  sector: string;
  country: string;
  deadline: string;
  postedBy: string;
}

export interface OpportunityResponse extends OpportunityDoc {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export async function createOrganization(data: Record<string, any>) {
  const orgRef = doc(collection(firestore, 'organizations'));
  const fullData = {
    ...data,
    status: 'submitted',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  await setDoc(orgRef, fullData);
  if (data.createdBy) {
    const userRef = doc(firestore, 'users', data.createdBy);
    await updateDoc(userRef, { organizationId: orgRef.id, updatedAt: new Date().toISOString() });
  }
  return { id: orgRef.id, ...fullData };
}

export async function getApprovedOrganizations() {
  const q = query(collection(firestore, 'organizations'), where('status', '==', 'approved'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function getOrganizationById(orgId: string) {
  const orgRef = doc(firestore, 'organizations', orgId);
  const orgSnap = await getDoc(orgRef);
  return orgSnap.exists() ? { id: orgSnap.id, ...orgSnap.data() } : null;
}

export async function getPendingOrganizations() {
  const q = query(collection(firestore, 'organizations'), where('status', 'in', ['submitted', 'pending', 'under review']));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function getOrganizationByUser(userUid: string) {
  const q = query(collection(firestore, 'organizations'), where('createdBy', '==', userUid));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function getUserPendingOrganizations(userUid: string) {
  const q = query(
    collection(firestore, 'organizations'),
    where('createdBy', '==', userUid),
    where('status', 'in', ['submitted', 'pending', 'under review'])
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function updateOrganizationStatus(orgId: string, status: string) {
  const orgRef = doc(firestore, 'organizations', orgId);
  await updateDoc(orgRef, { status, updatedAt: new Date().toISOString() });
}

export async function logAdminAction(actorUid: string, actorEmail: string | null, action: string, target: string, details?: string) {
  const logRef = doc(collection(firestore, 'adminActivity'));
  const entry = {
    actorUid,
    actorEmail,
    action,
    target,
    details: details || '',
    createdAt: serverTimestamp(),
  };
  await setDoc(logRef, entry);
  return { id: logRef.id, ...entry };
}

export async function getAdminActivity(limitNum = 20) {
  const q = query(
    collection(firestore, 'adminActivity'),
    orderBy('createdAt', 'desc'),
    limit(limitNum)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function submitConnectionRequest(payload: any) {
  const reqRef = doc(collection(firestore, 'connectionRequests'));
  const fullPayload = {
    ...payload,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  await setDoc(reqRef, fullPayload);
  return { id: reqRef.id, ...fullPayload };
}

export async function getActiveConnectionRequestBetween(senderOrgId: string, receiverOrgId: string) {
  const q = query(
    collection(firestore, 'connectionRequests'),
    where('senderOrgId', '==', senderOrgId),
    where('receiverOrgId', '==', receiverOrgId),
    where('status', 'in', ['pending', 'accepted'])
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function getAllConnectionRequests() {
  const q = query(collection(firestore, 'connectionRequests'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function getConnectionRequestsForUser(uid: string) {
  const q = query(collection(firestore, 'connectionRequests'), where('senderUid', '==', uid));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function getIncomingConnectionRequestsForOrg(orgId: string) {
  const q = query(collection(firestore, 'connectionRequests'), where('receiverOrgId', '==', orgId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function updateConnectionRequest(requestId: string, status: 'pending' | 'accepted' | 'declined' | 'cancelled' | 'closed') {
  const reqRef = doc(firestore, 'connectionRequests', requestId);
  await updateDoc(reqRef, { status, updatedAt: new Date().toISOString() });
}

export async function getOpportunities() {
  const q = query(collection(firestore, 'opportunities'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function createOpportunity(data: Record<string, any>) {
  const oppRef = doc(collection(firestore, 'opportunities'));
  const fullData = {
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  await setDoc(oppRef, fullData);
  return { id: oppRef.id, ...fullData };
}

const MOCK_ORGANIZATIONS = [
  { name: 'PetroLink Solutions',       type: 'SME',       country: 'Brunei',      sector: 'Downstream Oil & Gas', offerings: 'Fuel distribution logistics, depot management, supply chain coordination',           needs: 'Digital inventory tracking, regional partners, compliance support' },
  { name: 'Borneo Lubricants Co.',     type: 'Corporate', country: 'Malaysia',    sector: 'Downstream Oil & Gas', offerings: 'Industrial lubricants, automotive oils, maintenance products',                       needs: 'Distributor partnerships, sustainability reporting tools, export market access' },
  { name: 'Refinex Energy Services',   type: 'MSME',      country: 'Indonesia',   sector: 'Downstream Oil & Gas', offerings: 'Equipment maintenance, pipeline inspection, safety consulting',                       needs: 'Technical certifications, larger corporate clients, workforce training' },
  { name: 'FreshBite Foods',           type: 'MSME',      country: 'Brunei',      sector: 'Food',                 offerings: 'Packaged snacks, local food products, catering services',                            needs: 'Retail distribution, halal certification support, branding improvement' },
  { name: 'Nusantara AgroTrade',       type: 'SME',       country: 'Indonesia',   sector: 'Food',                 offerings: 'Processed agricultural goods, frozen food exports, bulk ingredients',                 needs: 'Cold chain logistics, overseas buyers, quality assurance systems' },
  { name: 'TasteCraft Kitchen',        type: 'Startup',   country: 'Singapore',   sector: 'Food',                 offerings: 'Ready-to-eat meals, cloud kitchen operations, food delivery partnerships',            needs: 'Investment funding, regional franchise partners, automated ordering system' },
  { name: 'CloudBridge Tech',          type: 'Startup',   country: 'Brunei',      sector: 'ICT',                  offerings: 'SaaS platforms, website development, cloud-based business tools',                     needs: 'Enterprise clients, cybersecurity certification, investor funding' },
  { name: 'DataSphere Analytics',      type: 'SME',       country: 'Malaysia',    sector: 'ICT',                  offerings: 'Data dashboards, AI reporting tools, business intelligence consulting',                needs: 'Access to industry datasets, government projects, regional expansion partners' },
  { name: 'NextWave Digital',          type: 'Corporate', country: 'Singapore',   sector: 'ICT',                  offerings: 'Digital transformation consulting, enterprise software, managed IT services',          needs: 'Local implementation partners, public sector connections, talent pipeline' },
  { name: 'ProServe Advisory',         type: 'SME',       country: 'Brunei',      sector: 'Services',             offerings: 'Business consulting, company registration support, HR advisory',                      needs: 'Digital client portal, strategic partners, access to SME networks' },
  { name: 'ASEAN Talent Hub',          type: 'Startup',   country: 'Philippines', sector: 'Services',             offerings: 'Recruitment platform, freelance talent matching, training programs',                  needs: 'Corporate clients, platform development funding, regional marketing support' },
  { name: 'Meridian Facilities Group', type: 'Corporate', country: 'Thailand',    sector: 'Services',             offerings: 'Facility management, cleaning services, building maintenance',                        needs: 'Smart building technology, ESG reporting tools, regional subcontractors' },
  { name: 'EcoTrail Adventures',       type: 'MSME',      country: 'Brunei',      sector: 'Tourism',              offerings: 'Eco-tours, guided nature experiences, cultural travel packages',                      needs: 'Online booking system, tourism board partnerships, multilingual marketing' },
  { name: 'IslandVista Travel',        type: 'SME',       country: 'Philippines', sector: 'Tourism',              offerings: 'Island tours, travel packages, hotel partnerships',                                   needs: 'International travel agents, digital payment integration, customer review platform' },
  { name: 'Heritage Routes Asia',      type: 'Startup',   country: 'Vietnam',     sector: 'Tourism',              offerings: 'Cultural tour marketplace, local guide booking, heritage experiences',                needs: 'Seed funding, local government partnerships, content creators' },
  { name: 'GreenLoop Materials',       type: 'Startup',   country: 'Brunei',      sector: 'Other',                offerings: 'Recycling solutions, waste collection tracking, circular economy consulting',          needs: 'IoT tracking system, corporate recycling clients, grant funding' },
  { name: 'ImpactBridge Capital',      type: 'Investor',  country: 'Singapore',   sector: 'Other',                offerings: 'Seed funding, mentorship, startup portfolio support',                                 needs: 'High-growth startups, co-investment partners, market intelligence' },
  { name: 'ASEAN Business Chamber',    type: 'Chamber',   country: 'Malaysia',    sector: 'Other',                offerings: 'Business networking, trade missions, policy advocacy, member support',                needs: 'Updated member database, digital engagement platform, cross-border collaboration partners' },
];

export async function seedMockOrganizations() {
  const now = new Date().toISOString();
  const results = [];
  for (const org of MOCK_ORGANIZATIONS) {
    const existing = await getDocs(query(collection(firestore, 'organizations'), where('name', '==', org.name)));
    if (!existing.empty) continue;
    const orgRef = doc(collection(firestore, 'organizations'));
    const fullData = { ...org, status: 'approved', createdBy: '', ownerEmail: '', isMockData: true, createdAt: now, updatedAt: now };
    await setDoc(orgRef, fullData);
    results.push({ id: orgRef.id, name: org.name });
  }
  return results;
}

export async function deleteMockOrganizations() {
  const q = query(collection(firestore, 'organizations'), where('isMockData', '==', true));
  const snapshot = await getDocs(q);
  for (const docSnap of snapshot.docs) {
    await deleteDoc(docSnap.ref);
  }
  return snapshot.size;
}

