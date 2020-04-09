import React, { Fragment } from "react";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';

export default {
  title: "Verify your account",
  description: "We have sent a 4 digit code via text message. Please enter it below.",
  Component: ({ valid, handleValid, handleNext, classes }) => {
    return (
      <Fragment>
        <TextField
          className={classes.field}
          fullWidth
          id="standard-basic"
          label="Confirm Code"
          placeholder="Enter the code you received here"
        />
        <div className={classes.actions}>
          <Button
            size="large"
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleNext}
            disabled={!valid}
          >
            Verify Code
          </Button>
        </div>
      </Fragment>
    );
  },
};

