import React from "react";
import { MuiThemeProvider } from "@material-ui/core/styles";
import { HashRouter as Router, Route } from "react-router-dom";

import ShellContent from "./ShellContent";
import { AppBar } from "../";
function AppShell(props) {
  const { routes, navtype, theme, logo } = props;
  return (
    <MuiThemeProvider theme={theme}>
      <Router>
        <>
          <ShellContent>
            <>
              {routes.map(({ path, Component, exact, isNav }, index) => (
                <Route
                  key={index}
                  exact={exact}
                  path={path}
                  component={() => (
                    <>
                      <Component />
                      {/**
                       *  Navigation types in ('btnav',lfdrawer')
                       *  Navigation can access route history via props, to siwtch between routes path
                       */}
                      {isNav && (
                        <Route
                          render={({ history }) => (
                            <AppBar
                              history={history}
                              value={0}
                              routes={routes.filter(route => route.showAction)}
                              path={path}
                              type={navtype}
                              logo={logo}
                            />
                          )}
                        />
                      )}
                    </>
                  )}
                />
              ))}
            </>
          </ShellContent>
        </>
      </Router>
    </MuiThemeProvider>
  );
}

export default AppShell;
