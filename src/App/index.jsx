import React from "react";
import "./App.css";
import CONTAINERS from "./containers";
import { AppShell } from "./components";
import theme from "./theme";

import { Provider } from "react-redux";

import store from "./store";
import Firebase, { FirebaseContext } from "./Firebase";

import logo from "./assets/img/logo.svg";

const config = {
  apiKey: "AIzaSyDKW5P_bgfzEJHDCGvAz0EDxbG0oYkHtWM",
  authDomain: "stage-01-4jobs.firebaseapp.com",
  databaseURL: "https://stage-01-4jobs.firebaseio.com",
  projectId: "stage-01-4jobs",
  storageBucket: "stage-01-4jobs.appspot.com",
  messagingSenderId: "818125733809",
  appId: "1:818125733809:web:cdcf643d1da7359893c790",
};

function App() {
  return (
    <Provider store={store}>
      <FirebaseContext.Provider value={new Firebase(config)}>
        <AppShell containers={CONTAINERS} theme={theme} logo={logo} />
      </FirebaseContext.Provider>
    </Provider>
  );
}

export default App;
