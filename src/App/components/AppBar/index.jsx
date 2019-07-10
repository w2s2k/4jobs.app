import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";

import { ToolBar } from "../";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  appBar: {
    boxShadow: "none",
    color: "#000000de",
    backgroundColor: "transparent",
    padding: "20px"
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    width: "10px"
  },
  logo: {}
}));

export default function MenuAppBar({ logo, actions, history, children }) {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <AppBar position="fixed" className={classes.appBar}>
        {children ? (
          React.cloneElement(children)
        ) : (
          <ToolBar history={history} logo={logo} actions={actions} />
        )}
      </AppBar>
    </div>
  );
}
