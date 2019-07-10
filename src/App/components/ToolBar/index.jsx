import React from "react";
import Toolbar from "@material-ui/core/Toolbar";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";

const useStyles = makeStyles(theme => ({
  logo: {
    height: "8vh"
  },
  divider: {
    flexGrow: 1
  }
}));

export default ({ logo, appName, history, actions }) => {
  const classes = useStyles();
  return (
    <Toolbar className={classes.root}>
      {logo ? (
        <img alt="logo" src={logo} className={classes.logo} />
      ) : (
        <Typography variant="h6" className={classes.title}>
          appName
        </Typography>
      )}
      <div className={classes.divider} />
      {actions.map(({ Icon, path, handler }, index) => (
        <IconButton
          aria-label="Type a job title..."
          aria-controls="menu-appbar"
          aria-haspopup="true"
          color="inherit"
          onClick={() => handler(history)}
          key={index}
        >
          <Icon />
        </IconButton>
      ))}
    </Toolbar>
  );
};
