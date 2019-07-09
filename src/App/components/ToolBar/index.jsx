import React from "react";
import Toolbar from "@material-ui/core/Toolbar";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";

const useStyles = makeStyles(theme => ({
  title: {
    flexGrow: 1,
    width: "10px"
  },
  logo: {
    width: "10vh",
    paddingTop: "10px"
  }
}));

export default ({ logo, appName, history, actions }) => {
  const classes = useStyles();
  return (
    <Toolbar>
      <Typography variant="h6" className={classes.title}>
        {logo ? (
          <img alt="logo" src={logo} className={classes.logo} />
        ) : (
          appName
        )}
      </Typography>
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
