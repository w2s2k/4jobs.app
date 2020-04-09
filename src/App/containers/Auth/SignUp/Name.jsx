import React, { Fragment } from "react";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';

export default {
  title: "What’s your name?",
  description:
    "Enter the name that appears on your driver’s licence, ID card, or passport.",
  Component: ({ valid, handleValid, handleNext, classes }) => {
    return (
      <Fragment>
        <div className={classes.content}>
          <TextField
            className={classes.field}
            fullWidth
            id="standard-basic"
            label="First name"
            placeholder="Enter your first name"
          />
          <TextField
            className={classes.field}
            fullWidth
            id="standard-basic"
            label="Middle name"
            placeholder="Enter your middle name"
          />
          <TextField
            className={classes.field}
            fullWidth
            id="standard-basic"
            label="Last name"
            placeholder="Enter your last name"
          />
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

