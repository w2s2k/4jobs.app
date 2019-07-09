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
    backgroundColor: "transparent"
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    width: "10px"
  },
  logo: {
    width: "10vh",
    paddingTop: "10px"
  }
}));

export default function MenuAppBar({ logo, appName, actions, history }) {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <AppBar position="fixed" className={classes.appBar}>
        <ToolBar history={history} logo={logo} actions={actions} />
      </AppBar>
    </div>
  );
}
