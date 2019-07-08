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

export default ({ logo, appName, routes, history }) => {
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
      {routes &&
        routes.map(({ Icon, path }, index) => (
          <IconButton
            aria-label="Type a job title..."
            aria-controls="menu-appbar"
            aria-haspopup="true"
            color="inherit"
            onClick={() => history.push(path)}
            key={index}
          >
            <Icon />
          </IconButton>
        ))}
    </Toolbar>
  );
};
