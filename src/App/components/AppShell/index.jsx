import React from "react";
import { HashRouter as Router, Route } from "react-router-dom";
import ShellContent from "./ShellContent";

function AppShell({ routes }) {
  return (
    <Router>
      <>
        <Route />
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
  );
}

export default AppShell;
