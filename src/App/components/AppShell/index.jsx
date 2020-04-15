import React from "react";
import { MuiThemeProvider } from "@material-ui/core/styles";
import {
  BrowserRouter,
  Switch,
  Redirect
} from "react-router-dom";

import NestedRoute from "./NestedRoute";

function AppShell({ containers,  theme, rootRoute="/" }) {
  return (
    <MuiThemeProvider theme={theme}>
      <BrowserRouter>
        <Switch>
          {containers.map(
            ({ path, Container, subPath, isNav, actions }, index) => (
              <NestedRoute
                path={path}
                isNav={isNav}
                actions={actions}
                Container={Container}
                subPath={subPath}
                key={index}
              />
            )
          )}
          <Redirect from="/" to={rootRoute} />
        </Switch>
      </BrowserRouter>
    </MuiThemeProvider>
  );
}

export default AppShell;
