import React from "react";
import Typography from "@material-ui/core/Typography";
import HomeIcon from "@material-ui/icons/Home";
import SearchIcon from "@material-ui/icons/Search";
import { BGImage } from "../../components";
import CloudImage from "../../assets/img/clouds1.png";

import useStyles from "./styles";

export default {
  title: "Portal",
  path: "/",
  exact: true,
  Icon: HomeIcon,
  Component: () => {
    const classes = useStyles();
    return (
      <BGImage img={CloudImage}>
        <>
          <div className={classes.centerContent}>
            <Typography variant="h2" gutterBottom className={classes.title}>
              4 JOBS
            </Typography>
            <Typography variant="h6" gutterBottom className={classes.title}>
              The power of on-demand services in your hand
            </Typography>
          </div>
        </>
      </BGImage>
    );
  },
  isNav: true,
  showAction: false,
  actions: [{
      title: 'Open Search',
      Icon: SearchIcon,
      handler: (history) => history.push('/discover')
  }]
};;