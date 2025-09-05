// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getAuth } from "firebase/auth";
import { getFirestore,addDoc,collection} from "firebase/firestore";
import { toast } from "react-toastify";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuHMBAkW2VZ_vQRSXzeDisrQv7dvBpxj4",
  authDomain: "netflix-clone-27790.firebaseapp.com",
  projectId: "netflix-clone-27790",
  storageBucket: "netflix-clone-27790.firebasestorage.app",
  messagingSenderId: "704869027486",
  appId: "1:704869027486:web:f3304dde8bca7545d7358f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);

const signup=async(name, email ,password)=>{
    try{
        const res=await createUserWithEmailAndPassword(auth,email,password);
        const user=res.user;
        await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            authProvider:"local",
            email
        });
    }
    catch(error){
        console.log(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));

    }
}
const login=async(email,password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password);
    }catch(error){
        console.log(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}
const logout=()=>{
    console.log("logout");
    signOut(auth);
}
export {signup,login,logout,auth,db};