import app from 'firebase/app';
import 'firebase/auth';
import 'firebase/database';
import 'firebase/functions';

class Firebase {
  constructor() {
   
    if (!process.env.REACT_APP_FIREBASE){
      throw new Error('Missing Firebase Config from enviroment');
    }
     const config = {
       apiKey: "AIzaSyDKW5P_bgfzEJHDCGvAz0EDxbG0oYkHtWM",
       authDomain: "stage-01-4jobs.firebaseapp.com",
       databaseURL: "https://stage-01-4jobs.firebaseio.com",
       projectId: "stage-01-4jobs",
       storageBucket: "stage-01-4jobs.appspot.com",
       messagingSenderId: "818125733809",
       appId: "1:818125733809:web:cdcf643d1da7359893c790"
     };

     app.initializeApp(config);

    /* Helper */

    this.serverValue = app.database.ServerValue;
    this.emailAuthProvider = app.auth.EmailAuthProvider;

    /* Firebase APIs */

    this.auth = app.auth();
    this.db = app.database();
    this.functions = app.functions();

    /* Social Sign In Method Provider */

    this.googleProvider = new app.auth.GoogleAuthProvider();
    this.facebookProvider = new app.auth.FacebookAuthProvider();
    this.twitterProvider = new app.auth.TwitterAuthProvider();
  }

  // *** Auth API ***
  registerUser = (data) => {
    return this.functions.httpsCallable('registerUser')(data)
  }
  
}

export default Firebase;
