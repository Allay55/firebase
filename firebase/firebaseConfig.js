import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
apiKey: "AIzaSyCR_ki7qRBEpJ1ymUfEjvy_HeLO4j_hkVc",
authDomain: "pruebafirebase-f0b87.firebaseapp.com",
projectId: "pruebafirebase-f0b87",
storageBucket: "pruebafirebase-f0b87.firebasestorage.app",
messagingSenderId: "645291393650",
appId: "1:645291393650:web:c7fd5532b373665cc9b8eb"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };