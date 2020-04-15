import React from "react";
import { MuiThemeProvider } from "@material-ui/core/styles";
import {
  BrowserRouter,
  Switch,
  Redirect,
  Route
} from "react-router-dom";

function AppShell({ containers, theme, rootRoute = "/"}) {
  return (
    <MuiThemeProvider theme={theme}>
      <BrowserRouter>
        <Switch>
          {containers.map(({ path, Container }, index) => (
            <Route key={index} exact path={path}>
              <Container/>
            </Route>
          ))}
          <Redirect from="/" to={rootRoute} />
        </Switch>
      </BrowserRouter>
    </MuiThemeProvider>
  );
}

export default AppShell;
