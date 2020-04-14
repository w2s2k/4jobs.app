import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid'
import logo from "../../assets/img/logo.svg";

import {
  Link
} from "react-router-dom";


const useStyles = makeStyles((theme) => ({
  root: {
    height: "100%",
  },
  description: {
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: "140%",
    fontSize: "18px",
    color: "#FAFAFA",
    marginBottom: theme.spacing(1),
  },
  logo: {
    height: theme.spacing(6),
    marginTop: theme.spacing(6),
    marginBottom: theme.spacing(7),
  },
  paper: {
    position: "relative",
    textAlign: "center",
    background: "black",
    padding: theme.spacing(4),
    minHeight: theme.spacing(60),
    maxWidth: "555px",
    [theme.breakpoints.down("sm")]: {
      borderRadius: 0,
      padding: theme.spacing(2.5),
      paddingTop: theme.spacing(1),
    },
  },
  actions: {
    position: "absolute",
    padding: theme.spacing(4),
    paddingBottom: theme.spacing(12),
    backgroundColor: "black",
    [theme.breakpoints.down("sm")]: {
      position: "fixed",
    },
    bottom: 0,
    left: 0,
    right: 0,
    "& button": {
      fontSize: "1.2rem",
    },
  },
  signInpButton: {
    marginTop: theme.spacing(2),
  },
}));

export default function SimplePaper() {
    const classes = useStyles();

    return (
      <Grid
        container
        direction="column"
        justify="center"
        alignItems="center"
        spacing={0}
        className={classes.root}
      >
        <Grid item container justify="center" xs={12} md={4} lg={4} xl={3}>
          <Paper className={classes.paper} elevation={3}>
            <img alt="logo" src={logo} className={classes.logo} />
            <Typography
              className={classes.description}
              align="center"
              variant="body1"
              component="p"
            >
              Mauris nec rhoncus iaculis tincidunt. Libero habitant purus,
              pretium amet dolor dolorac elementum lectus metus vestibulum
              sit.
            </Typography>
            <div className={classes.actions}>
              <Link to="/signup">
                  <Button
                    size="large"
                    fullWidth
                    variant="contained"
                    color="primary"
                  >
                    Sign Up
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  className={classes.signInpButton}
                  size="large"
                  fullWidth
                  variant="outlined"
                  color="secondary"
                >
                  Log In
                </Button>
              </Link>
            </div>
          </Paper>
        </Grid>
      </Grid>
    );
}