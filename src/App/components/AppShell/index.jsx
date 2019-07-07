import React, { Component } from "react";
import { HashRouter as Router, Route } from "react-router-dom";
import Navigation from "./Navigation";
import ShellContent from "./ShellContent";

function AppShell({ routes }) {
  return (
    <Router>
      <>
        <Route />
        <ShellContent>
          <>
            {routes.map((route, index) => (
              <Route
                key={index}
                exact={route.path === "/" ? true : false}
                path={route.path}
                component={route.Component}
              />
            ))}
          </>
        </ShellContent>
      </>
    </Router>
  );
}

export default AppShell;
