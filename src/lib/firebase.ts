// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyAyeoEusM8cFl-AKeXeQf4LN_SWJ79WOhg",
//   authDomain: "smc-water-pressure.firebaseapp.com",
//   projectId: "smc-water-pressure",
//   storageBucket: "smc-water-pressure.firebasestorage.app",
//   messagingSenderId: "889434218885",
//   appId: "1:889434218885:web:3f8c17fb1d6351e863a4ec"
// };

// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);
// export const db = getFirestore(app);

import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserSessionPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAyeoEusM8cFl-AKeXeQf4LN_SWJ79WOhg",
  authDomain: "smc-water-pressure.firebaseapp.com",
  projectId: "smc-water-pressure",
  storageBucket: "smc-water-pressure.firebasestorage.app",
  messagingSenderId: "889434218885",
  appId: "1:889434218885:web:3f8c17fb1d6351e863a4ec"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

// 👇 This line forces login every time browser is closed
setPersistence(auth, browserSessionPersistence);




