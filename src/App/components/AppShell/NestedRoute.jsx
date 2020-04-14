import React, { Fragment } from "react";
import {
    Switch,
    Route,
} from "react-router-dom";

// Since routes are regular React components, they
// may be rendered anywhere in the app, including in
// child elements.
//
// This helps when it's time to code-split your app
// into multiple bundles because code-splitting a
// React Router app is the same as code-splitting
// any other React app.

export default function NestedRoute({ path, Container, subPath, children }) {
    // The `path` lets us build <Route> paths that are
    // relative to the parent route, while the `url` lets
    // us build relative links.

    return (
        <Fragment>
            <Switch>
                {children}
                <Route exact path={path}>
                    <Container/>
                </Route>
                {
                    subPath && subPath.map(({ path: route, Container }, index) => (
                        <Route key={index} path={`${path}${route}`}>
                            <Container />
                        </Route>
                    ))}
                }
            </Switch>
        </Fragment>
    );
}
