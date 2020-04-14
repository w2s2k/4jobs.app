import React, { useEffect } from "react";
import "./App.css";
import CONTAINERS from "./containers";
import { AppShell } from "./components";
import theme from "./theme";

import logo from "./assets/img/logo.svg";
function App({ onAuthStateChanged}) {
  return (
    <AppShell containers={CONTAINERS} theme={theme} logo={logo}/>
  );
}


export default App;
