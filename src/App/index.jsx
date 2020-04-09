import React from "react";
import "./App.css";
import CONTAINERS from "./containers";
import { AppShell } from "./components";
import theme from "./theme";

import {
    Provider
} from 'react-redux';

import store from './store';

import logo from "./assets/img/logo.svg";
function App() {
  return (
    <Provider store={ store }>
      <AppShell
        containers={CONTAINERS}
        theme={theme}
        logo={logo}
      />
    </Provider>
  );
}

export default App;
