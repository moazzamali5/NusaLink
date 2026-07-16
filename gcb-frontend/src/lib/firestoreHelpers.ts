import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  deleteDoc,
  serverTimestamp,
  where,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import careersData from "@/data/careers.json";
import combosData from "@/data/riasecCombos.json";

export async function fetchCareersFromDB() {
  const careersCollection = collection(db, "careers");
  const snapshot = await getDocs(careersCollection);
  return snapshot.docs.map((docSnapshot) => ({ id: docSnapshot.id, ...docSnapshot.data() }));
}

export async function fetchCombosFromDB() {
  const combosCollection = collection(db, "riasecCombos");
  const snapshot = await getDocs(combosCollection);
  const combos: Record<string, any> = {};
  snapshot.docs.forEach((d) => {
    combos[d.id] = d.data();
  });
  return combos;
}

export async function createOrUpdateUserProfile(uid: string, email: string | null, userData?: { firstName?: string; lastName?: string }) {
  const userDocRef = doc(db, "users", uid);
  const userDoc = await getDoc(userDocRef);

  if (!userDoc.exists()) {
    // Check if user exists by email (for seeded users)
    if (email) {
      const usersCollection = collection(db, "users");
      const q = query(usersCollection, where("email", "==", email));
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        // User exists by email, update with UID
        const existingDoc = snapshot.docs[0];
        const existingData = existingDoc.data();

        // Create new document with UID and merge existing data
        await setDoc(userDocRef, {
          ...existingData,
          uid,
          updatedAt: serverTimestamp(),
        });

        // Optionally delete the old document
        await deleteDoc(existingDoc.ref);

        return { ...existingData, uid };
      }
    }

    // Create new user
    await setDoc(userDocRef, {
      email,
      firstName: userData?.firstName || "",
      lastName: userData?.lastName || "",
      role: email === "moazzamaligujjar5@gmail.com" ? "superadmin" : "user",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { email, role: email === "moazzamaligujjar5@gmail.com" ? "superadmin" : "user", firstName: userData?.firstName, lastName: userData?.lastName };
  }

  return { ...(userDoc.data() || {}), uid };
}

export async function getUserRole(uid: string, email: string | null) {
  // Try to fetch user role by UID
  const userDocByUid = await getDoc(doc(db, "users", uid));
  if (userDocByUid.exists()) {
    return userDocByUid.data()?.role as string;
  }

  // If not found, try to fetch user role by email
  if (email) {
    const userDocByEmail = await getDoc(doc(db, "users", email));
    if (userDocByEmail.exists()) {
      return userDocByEmail.data()?.role as string;
    }
  }

  // Default to "user" if no role is found
  return "user";
}

export async function requestAdminInvitation(uid: string, email: string | null) {
  const requestRef = doc(collection(db, "adminRequests"));
  await setDoc(requestRef, {
    userId: uid,
    email,
    status: "pending",
    requestedAt: serverTimestamp(),
  });
  return requestRef.id;
}

export async function fetchAdminRequests() {
  const q = query(collection(db, "adminRequests"), where("status", "==", "pending"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnapshot) => ({ id: docSnapshot.id, ...docSnapshot.data() }));
}

export async function approveAdminRequest(requestId: string, targetUserId: string) {
  const requestDocRef = doc(db, "adminRequests", requestId);
  await updateDoc(requestDocRef, {
    status: "approved",
    respondedAt: serverTimestamp(),
  });
  const userDocRef = doc(db, "users", targetUserId);
  await setDoc(userDocRef, { role: "admin", updatedAt: serverTimestamp() }, { merge: true });
}

export async function rejectAdminRequest(requestId: string) {
  const requestDocRef = doc(db, "adminRequests", requestId);
  await updateDoc(requestDocRef, {
    status: "rejected",
    respondedAt: serverTimestamp(),
  });
}

export async function setUserRole(uid: string, role: string) {
  const userDocRef = doc(db, "users", uid);
  await setDoc(userDocRef, { role, updatedAt: serverTimestamp() }, { merge: true });
}

export async function seedCareersToDB() {
  const careersCollection = collection(db, "careers");
  const seedPromises = careersData.careers.map((career) => {
    const careerRef = doc(careersCollection, career.id);
    return setDoc(careerRef, career, { merge: true });
  });
  await Promise.all(seedPromises);
}

export async function seedRiasecCombosToDB() {
  const combosCollection = collection(db, "riasecCombos");
  const seedPromises = Object.entries(combosData.combos).map(([code, combo]) => {
    const comboRef = doc(combosCollection, code);
    return setDoc(comboRef, combo, { merge: true });
  });
  await Promise.all(seedPromises);
}

export async function seedUsersToDB() {
  const usersCollection = collection(db, "users");

  // Seed the main admin user
  const adminUserRef = doc(usersCollection, "moazzamaligujjar5@gmail.com");
  await setDoc(adminUserRef, {
    email: "moazzamaligujjar5@gmail.com",
    role: "superadmin",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }, { merge: true });

  console.log("Super admin user seeded");
}
