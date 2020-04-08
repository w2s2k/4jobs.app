import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";

const useStyles = makeStyles((theme) => ({
  root: {
    height: "100%",
  },
  description: {
    color: "#FAFAFA",
  },
  logo: {
    height: theme.spacing(6),
    marginTop: theme.spacing(6),
    marginBottom: theme.spacing(7),
  },
  actions: {
    marginTop: theme.spacing(9),
    [theme.breakpoints.down("sm")]: {
      position: "absolute",
      padding: theme.spacing(6),
      bottom: 0,
      left: 0,
      right: 0,
    },
  },
  signInpButton: {
    marginTop: theme.spacing(2),
  },
  paper: {
    padding: theme.spacing(6),
    textAlign: "center",
    background: "black",
    [theme.breakpoints.down("sm")]: {
      borderRadius: 0,
    },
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
          <Typography
            className={classes.description}
            align="center"
            variant="body1"
            component="p"
          >
            Mauris nec rhoncus iaculis tincidunt. Libero habitant purus, pretium
            amet dolor dolorac elementum lectus metus vestibulum sit.
          </Typography>
          <div className={classes.actions}>
            
          </div>
        </Paper>
      </Grid>
    </Grid>
  );
}
