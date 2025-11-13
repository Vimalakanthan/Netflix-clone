import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBrNXHtmweOqgzKs9Kq4J4sl4orjrXa8IU",
  authDomain: "netflix-clone-4b934.firebaseapp.com",
  projectId: "netflix-clone-4b934",
  storageBucket: "netflix-clone-4b934.firebasestorage.app",
  messagingSenderId: "988701237275",
  appId: "1:988701237275:web:97ebb18ac084b7c4ced8be",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(
      collection(db, "user"), {
        uid: user.uid,
        name,
        authProvider: "local",
        email,
      });
    
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
};

const login = async ( email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
};

const logout = () => {
  signOut(auth);
};

export { auth, db, login, signup, logout };
