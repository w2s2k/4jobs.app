import React from "react";
import { MuiThemeProvider } from "@material-ui/core/styles";
import { HashRouter as Router, Route } from "react-router-dom";

import ShellContent from "./ShellContent";
import { AppBar } from "../";

function AppShell(props) {
  const { containers, navtype, theme, logo } = props;
  return (
    <MuiThemeProvider theme={theme}>
      <Router>
        <>
          <ShellContent>
            <>
              {containers.map(
                ({ path, Component, exact, isNav, actions }, index) => (
                  <Route
                    key={index}
                    exact={exact}
                    path={path}
                    component={history => (
                      <>
                        <Component history={history.history} />
                        {/**
                         *  Navigation types in ('btnav',lfdrawer')
                         *  Navigation can access route history via props, to siwtch between containers path
                         */}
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
                      </>
                    )}
                  />
                )
              )}
            </>
          </ShellContent>
        </>
      </Router>
    </MuiThemeProvider>
  );
}

export default AppShell;
