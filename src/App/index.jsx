import React from "react";
import "./App.css";
import CONTAINERS, { LogIn } from "./containers";
import { AppShell } from "./components";
import theme from "./theme";
import logo from "./assets/img/logo.svg";
import {AppContext} from './context'

function App() {
  return (
    <AppContext.Provider>
      <AppShell
        rootRoute={LogIn.path}
        containers={CONTAINERS}
        theme={theme}
        logo={logo}
      />
    </AppContext.Provider>
  );
}


export default App;
