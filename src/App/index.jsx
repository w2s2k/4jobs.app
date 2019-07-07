import React from "react";
import "./App.css";
import ROUTES from "./routes";
import { AppShell } from "./components";
import { MuiThemeProvider } from "@material-ui/core/styles";
import theme from "./theme";

function App() {
  return (
    <MuiThemeProvider theme={theme}>
      <AppShell
        /* Route Item { title, path, icon, component } */
        routes={ROUTES}
      />
    </MuiThemeProvider>
  );
}

export default App;
