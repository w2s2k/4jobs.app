import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import KeyboardEventHandler from "react-keyboard-event-handler";

import { SearchWizard } from "../../components";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  }
}));

export default ({ history, eventKey }) => {
  const classes = useStyles();
  return (
    <Grid container className={classes.root}>
      <Grid item xs={1} />
      <Grid item xs={10}>
        <Grid container justify="center">
          <KeyboardEventHandler
            handleKeys={["esc"]}
            onKeyEvent={key => history.push("/")}
          >
            <SearchWizard
              history={history}
              translations={{ placeholder: "Type a job occupation..." }}
            />
          </KeyboardEventHandler>
        </Grid>
      </Grid>
      <Grid item xs={1} />
    </Grid>
  );
};
