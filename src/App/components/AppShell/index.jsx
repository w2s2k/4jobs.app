import React, {Fragment} from "react";
import { MuiThemeProvider } from "@material-ui/core/styles";
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from "react-router-dom";

import ShellContent from "./ShellContent";
import NestedRoute from "./NestedRoute";
import { AppBar } from "../";

function AppShell({ containers, navtype, theme, logo, user }) {

  return (
    <MuiThemeProvider theme={theme}>
      <Router>
        <Fragment>
          <ShellContent>
            <Switch>
              {containers.map(
                ({ path, Container, subPath, isNav, actions }, index) => (
                  <NestedRoute
                    path={path}
                    Container={Container}
                    subPath={subPath}
                    key={index}
                  >
                    {isNav && actions && (
                      <Route
                        render={({ history }) => (
                          <AppBar
                            history={history}
                            value={0}
                            path={path}
                            type={navtype}
                            logo={logo}
                            actions={actions}
                          />
                        )}
                      />
                    )}
                  </NestedRoute>
                )
              )}
            </Switch>
          </ShellContent>
        </Fragment>
      </Router>
    </MuiThemeProvider>
  );
}

export default AppShell;
