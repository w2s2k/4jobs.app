import React, { Fragment } from "react";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';

export default {
  title: "What’s your name?",
  fields:[
    'firstName',
    'middleName',
    'lastName',
  ],
  description:
    "Enter the name that appears on your driver’s licence, ID card, or passport.",
  Component: ({ values, errors, touched, fields, handleBlur, handleChange, isValid, initialErrors, dirty,  initialTouched, handleNext, classes }) => {
    console.log("What’s your name?", { values, errors, touched, fields, handleBlur, handleChange, isValid, dirty, initialErrors, initialTouched, handleNext, classes })
    const { firstName, middleName, lastName} = values;

    return (
      <Fragment>
        <div className={classes.content}>
          <TextField
            className={classes.field}
            fullWidth
            name={'firstName'}
            value={firstName}
            label={fields.firstName.label}
            placeholder={fields.firstName.placeholder}
            onBlur={handleBlur}
            onChange={handleChange}
            error={errors.firstName && touched.firstName ? true : false}
            helperText={errors.firstName && touched.firstName ? errors.firstName : ""}
          />
          <TextField
            className={classes.field}
            fullWidth
            name={'middleName'}
            value={middleName}
            label={fields.middleName.label}
            placeholder={fields.middleName.placeholder}
            onBlur={handleBlur}
            onChange={handleChange}
            error={errors.middleName && touched.middleName ? true : false}
            helperText={errors.middleName && touched.middleName ? errors.middleName : ""}
          />
          <TextField
            className={classes.field}
            fullWidth
            name={'lastName'}
            value={lastName}
            label={fields.lastName.label}
            placeholder={fields.lastName.placeholder}
            onBlur={handleBlur}
            onChange={handleChange}
            error={errors.lastName && touched.lastName ? true : false}
            helperText={errors.lastName && touched.lastName ? errors.lastName : ""}
          />
        </div>
        <div className={classes.actions}>
          <Button
            size="large"
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleNext}
            disabled={!(isValid && dirty)}
          >
            Next
          </Button>
        </div>
      </Fragment>
    );
  },
};

