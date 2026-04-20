// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getDatabase, set, get, ref, update, remove, push } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-77VLTfBtI6av8TImdhBYMWxXLSBzpgQ",
  authDomain: "mobile-app-92bf6.firebaseapp.com",
  projectId: "mobile-app-92bf6",
  storageBucket: "mobile-app-92bf6.firebasestorage.app",
  messagingSenderId: "388167772221",
  appId: "1:388167772221:web:81df3792070e407f916254",
  measurementId: "G-Y75SJ3BZZE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
console.log(db);



//Function to write user data to Firebase Realtime Database
function writeUserData(userId, name, email) {
    //Get the database instance
    //const db = getDatabase();
    //Create a reference/points to 'users/{userID}' and set the data (name and email)
  set(ref(db, 'users/' + userId), {
    name: name,
    email: email
  });
}
writeUserData(1, "Divashree", "divashreerana@gmail.com")