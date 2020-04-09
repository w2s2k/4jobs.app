import React from "react";
import Typography from "@material-ui/core/Typography";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Facebook from '../../../assets/img/facebook.svg';
import Gmail from '../../../assets/img/gmail.svg';



export default {
  title: "How you want to register?",
  description: "Authentication via mobile phone number or via email address",
  Component: ({ values, fields, validationSchema, handleBlur, handleChange, valid, handleValid, handleNext, classes }) => {
    return (
      <form>
        <div className={classes.content}>
          <TextField
            className={classes.field}
            fullWidth
            name={'userName'}
            value={values.userName}
            label={fields.userName.label}
            placeholder={fields.userName.placeholder}
            onBlur={handleBlur}
            onChange={handleChange}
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
      </form>
    );
  },
};
