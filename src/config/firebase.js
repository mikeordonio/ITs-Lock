
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDHuhewc7Ig5SE341c6uIxdtr_lTBu_rOw",
  authDomain: "door-lock-f93e7.firebaseapp.com",
  databaseURL: "https://door-lock-f93e7-default-rtdb.firebaseio.com",
  projectId: "door-lock-f93e7",
  storageBucket: "door-lock-f93e7.firebasestorage.app",
  messagingSenderId: "300353828798",
  appId: "1:300353828798:web:07d637e6fbe55c0ed4abef",
  measurementId: "G-K6EJDXTL8Z"
};  

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db};
 