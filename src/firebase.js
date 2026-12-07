
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCkey6VpIFn6PRiAKKj_6MaZQzwfO8XYLw",
  authDomain: "school-3bc04.firebaseapp.com",
  projectId: "school-3bc04",
  storageBucket: "school-3bc04.firebasestorage.app",
  messagingSenderId: "914161248392",
  appId: "1:914161248392:web:efafc87b7104341560d73d",
  measurementId: "G-CKY79H7F9B"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
