import React from "react";
import HomeIcon from "@material-ui/icons/Home";
import Steps from './Steps'

export default {
  title: "Sign Up",
  path: "signup",
  Icon: HomeIcon,
  Component: () => {
    return <Steps />;
  },
};
