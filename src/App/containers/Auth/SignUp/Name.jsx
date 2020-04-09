import React, { Fragment } from "react";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';

export default {
  title: "What’s your name?",
  description:
    "Enter the name that appears on your driver’s licence, ID card, or passport.",
  Component: ({ values, fields, validationSchema, handleBlur, handleChange, valid, handleValid, handleNext, classes }) => {
    console.log("What’s your name?", { values, validationSchema, valid, handleValid, handleNext, classes, handleBlur, handleChange })
    return (
      <Fragment>
        <div className={classes.content}>
          <TextField
            className={classes.field}
            fullWidth
            name={'firstName'}
            value={values.firstName}
            label={fields.firstName.label}
            placeholder={fields.firstName.placeholder}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          <TextField
            className={classes.field}
            fullWidth
            name={'middleName'}
            value={values.middleName}
            label={fields.middleName.label}
            placeholder={fields.middleName.placeholder}
          />
          <TextField
            className={classes.field}
            fullWidth
            name={'lastName'}
            value={values.lastName}
            label={fields.lastName.label}
            placeholder={fields.lastName.placeholder}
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

