// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyB39dHkUkoWPZ7zrm1Hui6NjhnDYs_8leg",
    authDomain: "ledgerly-146e7.firebaseapp.com",
    projectId: "ledgerly-146e7",
    storageBucket: "ledgerly-146e7.firebasestorage.app",
    messagingSenderId: "410301834825",
    appId: "1:410301834825:web:d4e3cf3554ac3d57840198",
    measurementId: "G-G996GCFJZT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);