
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDOk16BPyqJr8CXZS5SoX1yrkQWsMPMV1w",
  authDomain: "shraddha-traders-33dd8.firebaseapp.com",
  projectId: "shraddha-traders-33dd8",
  storageBucket: "shraddha-traders-33dd8.firebasestorage.app",
  messagingSenderId: "767938614653",
  appId: "1:767938614653:web:9114a61318b15805f3e814"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
