import React from "react";
import "./App.css";
import CONTAINERS, { LogIn } from "./containers";
import { AppShell } from "./components";
import theme from "./theme";

import logo from "./assets/img/logo.svg";
function App() {
  return (
    <AppShell
      rootRoute={LogIn.path}
      containers={CONTAINERS}
      theme={theme}
      logo={logo}
    />
  );
}


export default App;
