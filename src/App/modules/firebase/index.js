
import React from 'react'

import firebase from "firebase/app";

import { FirestoreProvider as FirestoreP } from "@react-firebase/firestore";
const config = require('./config.js');


export function FirestoreProvider({children}){
    return (
        <FirestoreP {...config} firebase={firebase}>
            {React.cloneElement(children)}
        </FirestoreP>
    )
}


export default {
    FirestoreProvider
} 
