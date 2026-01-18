import { initializeApp, getApps, getApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
}

// Debug logging - check if environment variables are loaded
console.log('🔥 Firebase Initialization Check:')
console.log('API Key:', firebaseConfig.apiKey ? '✓ Set' : '✗ MISSING')
console.log('Auth Domain:', firebaseConfig.authDomain ? '✓ Set' : '✗ MISSING')
console.log('Project ID:', firebaseConfig.projectId ? '✓ Set' : '✗ MISSING')
console.log('Storage Bucket:', firebaseConfig.storageBucket ? '✓ Set' : '✗ MISSING')
console.log('Messaging Sender ID:', firebaseConfig.messagingSenderId ? '✓ Set' : '✗ MISSING')
console.log('App ID:', firebaseConfig.appId ? '✓ Set' : '✗ MISSING')

// Check if any required fields are missing
const missingFields = Object.entries(firebaseConfig)
  .filter(([key, value]) => !value)
  .map(([key]) => key)

if (missingFields.length > 0) {
  console.error('❌ Missing Firebase environment variables:', missingFields)
  console.error('Make sure your .env.local file is in the root directory and contains:')
  missingFields.forEach(field => {
    const envVarName = 'NEXT_PUBLIC_' + field.replace(/([A-Z])/g, '_$1').toUpperCase()
    console.error(`  ${envVarName}=your-value-here`)
  })
}

let app
let db

try {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp()
  db = getFirestore(app)
  console.log('✅ Firebase initialized successfully')
} catch (error) {
  console.error('❌ Firebase initialization failed:', error)
  throw error
}

export { app, db }