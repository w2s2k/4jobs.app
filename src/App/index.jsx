import React from "react";
import "./App.css";
import ROUTES from "./routes";
import { AppShell } from "./components";
import theme from "./theme";

import logo from "./assets/img/logo.png";
function App() {
  return (
    <AppShell
      /* Route Item { title, path, icon, component } */
      routes={ROUTES}
      theme={theme}
      logo={logo}
    />
  );
}

export default App;
