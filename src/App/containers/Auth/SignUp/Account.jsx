import React, { Fragment } from "react";
import Typography from "@material-ui/core/Typography";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Facebook from '../../../assets/img/facebook.svg';
import Gmail from '../../../assets/img/gmail.svg';



export default {
  fields: ['userName'],
  title: "How you want to register?",
  description: "Authentication via mobile phone number or via email address",
  Component: ({ values, errors, touched, fields, handleBlur, handleChange, isValid, initialErrors, dirty, initialTouched, handleNext, classes }) => {
    const { userName } = values;
    
    return (
      <Fragment>
        <TextField
          className={classes.field}
          fullWidth
          name={'userName'}
          value={userName}
          label={fields.userName.label}
          placeholder={fields.userName.placeholder}
          onBlur={handleBlur}
          onChange={handleChange}
          error={errors.userName && touched.userName ? true : false}
          helperText={errors.userName && touched.userName ? errors.userName : ""}
        />
        <div className={classes.actions}>
          <Button
            size="large"
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleNext}
            disabled={!(touched.userName && isValid)}
          >
            Next
          </Button>

          <div className={classes.social}>
            <Typography
              className={classes.description2}
              variant="subtitle1"
              align="center"
              gutterBottom
            >
              or Sign Up with
            </Typography>
            <div style={{ display: "flex" }}>
              <Button
                startIcon={<img alt="logo" src={Facebook} />}
                fullWidth
                size="large"
                variant="outlined"
                color="primary"
              >
                Facebook
              </Button>
              <Button
                className={classes.gmail}
                startIcon={<img alt="logo" src={Gmail} />}
                fullWidth
                size="large"
                variant="outlined"
                color="primary"
              >
                Gmail
              </Button>
            </div>
          </div>
        </div>
      </Fragment>
    );
  },
};
