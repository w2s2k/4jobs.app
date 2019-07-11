import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";

import { ToolBar } from "../";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    marginBottom: theme.spacing(10)
  },
  appBar: {
    boxShadow: "none",
    color: "#000000de",
    backgroundColor: "white",
    padding: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    width: "10px"
  }
}));

export default function MenuAppBar({ logo, actions, history, children }) {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <AppBar className={classes.appBar}>
        {children ? (
          React.cloneElement(children)
        ) : (
          <ToolBar history={history} logo={logo} actions={actions} />
        )}
      </AppBar>
    </div>
  );
}
