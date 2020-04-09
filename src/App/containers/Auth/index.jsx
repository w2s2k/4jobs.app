import React from "react";
import HomeIcon from "@material-ui/icons/Home";
import SearchIcon from "@material-ui/icons/Search";
import Auth from "./Auth";

import SignUp from "./SignUp";

export default {
  title: "Auth",
  path: "/",
  exact: true,
  subPath: [SignUp],
  Icon: HomeIcon,
  Component: () => {
    return  <Auth />;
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
};