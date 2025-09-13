import { getApps, initializeApp, applicationDefault, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const projectId = process.env.FIREBASE_PROJECT_ID
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
let privateKey = process.env.FIREBASE_PRIVATE_KEY

if (privateKey && privateKey.includes('\\n')) privateKey = privateKey.replace(/\\n/g,'\n')

const app = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential: clientEmail && privateKey ? cert({ projectId, clientEmail, privateKey }) : applicationDefault(),
      projectId,
    })

export const adminDb = getFirestore(app)
