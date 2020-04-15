import * as React from "react";
import * as firebase from "firebase/app";
import "firebase/auth";
import {
  FirebaseAuthProvider,
  FirebaseAuthConsumer,
} from "@react-firebase/auth";

const config = {
  apiKey: "AIzaSyDKW5P_bgfzEJHDCGvAz0EDxbG0oYkHtWM",
  authDomain: "stage-01-4jobs.firebaseapp.com",
  databaseURL: "https://stage-01-4jobs.firebaseio.com",
  projectId: "stage-01-4jobs",
  storageBucket: "stage-01-4jobs.appspot.com",
  messagingSenderId: "818125733809",
  appId: "1:818125733809:web:cdcf643d1da7359893c790"
};

export default ({children})=>{
  return (
    <FirebaseAuthProvider {...config} firebase={firebase}>
      <FirebaseAuthConsumer>
          {children}
        </FirebaseAuthConsumer>
    </FirebaseAuthProvider>
  );
}