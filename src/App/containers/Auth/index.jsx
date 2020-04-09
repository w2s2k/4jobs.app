import React from "react";
import HomeIcon from "@material-ui/icons/Home";
import SearchIcon from "@material-ui/icons/Search";
import Auth from "./Auth";

import { makeStyles } from "@material-ui/core/styles";
import SignUp from "./SignUp";

const useStyles = makeStyles({
  title: {},
  subtitle: {},
  logo: {},
  workersImg: {
    width: "100vh",
    position: "absolute",
    bottom: 0,
  },
  centerContent: {
    flexDirection: "column",
    justifyContent: "center",
    display: "flex",
  },
});

export default {
  title: "Auth",
  path: "/",
  exact: true,
  subPath: [SignUp],
  Icon: HomeIcon,
  Component: () => {
    const classes = useStyles();
    return (
      <div className={classes.centerContent}>
        <Auth />
      </div>
    );
  },
  isNav: false,
  showAction: false,
  actions: [
    {
      title: "Open Search",
      Icon: SearchIcon,
      handler: (history) => history.push("/discover"),
    },
  ],
};;