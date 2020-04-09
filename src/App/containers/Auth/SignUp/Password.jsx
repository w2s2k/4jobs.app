import React, { Fragment } from "react";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import Grid from "@material-ui/core/Grid";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";


export default {
  title: "Pick a password",
  description:
    "Please create a password using the security guides lines below.",
  Component: ({ valid, handleValid, handleNext, classes }) => {
      
    return (
      <Fragment>
        <div className={classes.content}>
          <TextField
            className={classes.field}
            fullWidth
            id="standard-basic"
            label="Password"
            placeholder="Enter a strong password"
          />
          <div className={classes.instructions}>
            <Grid container>
              <Grid item xs={6} sm={6}>
                <ListItem disableGutters>
                  <ListItemIcon className={classes.itemIcon}>
                    <CheckCircleIcon />
                  </ListItemIcon>
                  <ListItemText primary="lowercase" />
                </ListItem>
              </Grid>
              <Grid item xs={6} sm={6}>
                <ListItem disableGutters>
                  <ListItemIcon className={classes.itemIcon}>
                    <CheckCircleIcon />
                  </ListItemIcon>
                  <ListItemText primary="uppercase" />
                </ListItem>
              </Grid>
              <Grid item xs={6} sm={6}>
                <ListItem disableGutters>
                  <ListItemIcon className={classes.itemIcon}>
                    <CheckCircleIcon />
                  </ListItemIcon>
                  <ListItemText primary="numbers (0-9)" />
                </ListItem>
              </Grid>
              <Grid item xs={6} sm={6}>
                <ListItem disableGutters>
                  <ListItemIcon className={classes.itemIcon}>
                    <CheckCircleIcon />
                  </ListItemIcon>
                  <ListItemText primary="8+ characters" />
                </ListItem>
              </Grid>
            </Grid>
          </div>
        </div>
        <div className={classes.actions}>
          <Button
            size="large"
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleNext}
            disabled={!valid}
          >
            Next
          </Button>
        </div>
      </Fragment>
    );
  },
};

