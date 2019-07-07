import React from "react";
import Typography from "@material-ui/core/Typography";

import { BGImage } from "../../components";
import CloudImage from "../../assets/img/clouds1.png";

import { ReactComponent as Logo } from "../../assets/img/logo.svg";
import useStyles from "./styles";

export default () => {
  const classes = useStyles();
  return (
    <BGImage img={CloudImage}>
      <>
        <div className={classes.centerContent}>
          <Logo className={classes.logo} />
          <Typography variant="h2" gutterBottom className={classes.title}>
            4 JOBS APP
          </Typography>
          <Typography variant="h6" gutterBottom className={classes.title}>
            The power of on-demand services in your hand
          </Typography>
        </div>
      </>
    </BGImage>
  );
};
