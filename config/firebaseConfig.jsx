import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA7BPP2WaBXPgRrW6Y6Syan9IVvwmsXYcI",
  authDomain: "course-996e2.firebaseapp.com",
  projectId: "course-996e2",
  storageBucket: "course-996e2.firebasestorage.app",
  messagingSenderId: "205109688322",
  appId: "1:205109688322:web:abeb0dd3791d6a26e04f1b",
  measurementId: "G-Z2HED0HXTV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});
export const db = getFirestore(app);
const analytics = getAnalytics(app);