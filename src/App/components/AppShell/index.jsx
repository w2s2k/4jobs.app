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
          {/**
           *  Navigation types in ('btnav',lfdrawer')
           *  Navigation can access route history via props, to siwtch between routes path
           */}
          <Route
            render={({ history }) => (
              <AppBar
                history={history}
                value={0}
                routes={routes.filter(route => route.isNav)}
                type={navtype}
                logo={logo}
              />
            )}
          />
          <ShellContent>
            <>
              {routes.map(({ path, Component, exact }, index) => (
                <Route
                  key={index}
                  exact={exact}
                  path={path}
                  component={Component}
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
