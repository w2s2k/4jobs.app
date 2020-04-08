import React from "react";
import HomeIcon from "@material-ui/icons/Home";
import SearchIcon from "@material-ui/icons/Search";
import Auth from "./Auth";

import useStyles from "./styles";


export default {
  title: "Portal",
  path: "/",
  exact: true,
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
  actions: [{
      title: 'Open Search',
      Icon: SearchIcon,
      handler: (history) => history.push('/discover')
  }]
};;