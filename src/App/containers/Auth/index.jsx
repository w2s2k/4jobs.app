import React from "react";
import HomeIcon from "@material-ui/icons/Home";
import SearchIcon from "@material-ui/icons/Search";
import Auth from "./Auth";

import SignUp from "./SignUp";
import LogIn from "./Login";

export default {
  title: "Auth",
  path: "/",
  exact: true,
  subPath: [SignUp, LogIn],
  Icon: HomeIcon,
  Component: () => {
    return <Auth />;
  },
  isNav: false,
  showAction: false
};