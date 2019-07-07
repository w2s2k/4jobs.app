import React from "react";
import "./App.css";
import { MuiThemeProvider } from "@material-ui/core/styles";
import theme from "./theme";

function App() {
  return (
    <MuiThemeProvider theme={theme}>
      <h1>4 Jobs App</h1>
    </MuiThemeProvider>
  );
}

export default App;
