import "server-only";

import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";
import { requireServiceKey } from "./serviceKey";

const rawFirebaseKey =
  process.env.FIREBASE_SERVICE_ACCOUNT_KEY ||
  process.env.FIREBASE_SERVICE_ACCOUNT_KEY_BASE64 ||
  process.env.GOOGLE_SERVICE_KEY ||
  process.env.GOOGLE_SERVICE_KEY_BASE64;

const serviceAccount = requireServiceKey(
  rawFirebaseKey,
  "FIREBASE_SERVICE_ACCOUNT_KEY or GOOGLE_SERVICE_KEY"
);

const storageBucket =
  process.env.FIREBASE_STORAGE_BUCKET ||
  process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;

export const firebaseAdminApp = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential: cert(serviceAccount),
      storageBucket
    });

export const adminDb = getFirestore(firebaseAdminApp);
export const adminStorage = getStorage(firebaseAdminApp);
