import React from 'react';
import firebase from '@firebase/app';
import '@firebase/firestore';
import { FirestoreProvider, FirestoreDocument } from 'react-firestore';
import WorkIcon from "@material-ui/icons/Work";

import {ListView } from '../../components'

const config = {
  apiKey: "AIzaSyBnSMDmWktRH-A8iyDVtLN3pw_kKFcgDkw",
  projectId: "soc-api-9aad4",
};

firebase.initializeApp(config);

export default {
    title: "Occupation",
    path: "/discover/occupations/:code",
    exact: true,
    Icon: WorkIcon,
    Component:  ({ history, match }) => {
      console.log ({ history })
      console.log({match})
      const {params} = match

      const path =`occupations/${params.code}`;

      return  <FirestoreProvider firebase={firebase}>
                  <FirestoreDocument
                    path={path}
                    render={({ isLoading, data }) => {
                      console.log({data})
                      return isLoading ? (
                        <h1 >Loading</h1>
                      ) : (
                        <div>
                          <h1>{data.name}</h1>
                          <h2>
                            {data.code} - {data.family}
                          </h2>
                          <p>{data.description}</p>
                          <ListView />
                        </div>
                      );
                    }}
                  />
             </FirestoreProvider>;
    },
    isNav: false
};

