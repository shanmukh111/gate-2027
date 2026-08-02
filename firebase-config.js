/* ------------------------------------------------------------------
   firebase-config.js

   Replace the placeholder values below with the ones from your own
   Firebase project. You get them from:

     Firebase console -> Project settings (gear icon)
       -> "Your apps" -> Web app -> "SDK setup and configuration"
       -> select "Config"

   These values are NOT secrets. They ship in every Firebase web app and
   are safe to commit to a public repo. What actually protects your data
   is the Firestore security rule in firestore.rules, which only lets a
   signed-in user read and write their own document.
   ------------------------------------------------------------------ */

export const firebaseConfig = {
  apiKey: "AIzaSyASkG-TQVyA2hbg6QqjOFE_4SkAPyZ-BXE",
  authDomain: "gate-2027-2e561.firebaseapp.com",
  projectId: "gate-2027-2e561",
  storageBucket: "gate-2027-2e561.firebasestorage.app",
  messagingSenderId: "148085840508",
  appId: "1:148085840508:web:8cf5528eae88452dc887f9"
};
