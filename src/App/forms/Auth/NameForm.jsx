import React, { Fragment } from "react";
import Typography from "@material-ui/core/Typography";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Facebook from '../../assets/img/facebook.svg';
import Gmail from '../../assets/img/gmail.svg';
import { PaperContent } from "../../components/Layouts";
import { Formik } from "formik";
import * as yup from 'yup';

export default ({ handleSubmit, fields, buttonText }) => {
  return (
    <Formik
      initialValues={
        Object.keys(fields).reduce((obj, field) => {
          obj[field] = '';
          return obj;
        }, {})
      }
      validationSchema={
        yup.object().shape(
          Object.keys(fields).reduce((obj, key) => {
            obj[key] = fields[key]["yup"].label(fields[key]["label"]);
            return obj;
          }, {})
        )
      }
    >
      {({ touched, errors, values, handleChange, isValid, dirty, handleBlur }) => {
        console.log("What’s your name?", { touched, errors, values, handleChange, isValid, dirty, handleBlur, handleSubmit })
        const {firstName,middleName,lastName} = values;
        return (
          <PaperContent
            title={"What’s your name?"}
            description={"Enter the name that appears on your driver’s licence, ID card, or passport."}
            actions={({ classes }) => {
              return (
                <Fragment>
                  <Button
                    size="large"
                    fullWidth
                    variant="contained"
                    color="primary"
                    disabled={!(isValid && dirty)}
                    onClick={() => handleSubmit(values)}
                  >
                    {buttonText}
                  </Button>
                </Fragment>
              )
            }}
          >
            {({ classes }) => (
              <Fragment>
                <TextField
                  className={classes.field}
                  fullWidth
                  name={"firstName"}
                  value={firstName}
                  label={fields.firstName.label}
                  placeholder={fields.firstName.placeholder}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  error={errors.firstName && touched.firstName}
                  helperText={errors.firstName && touched.firstName ? errors.firstName : ""}
                />
                <TextField
                  className={classes.field}
                  fullWidth
                  name={"middleName"}
                  value={middleName}
                  label={fields.middleName.label}
                  placeholder={fields.middleName.placeholder}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  error={errors.middleName && touched.middleName}
                  helperText={errors.middleName && touched.middleName ? errors.middleName : ""}
                />
                <TextField
                  className={classes.field}
                  fullWidth
                  name={"lastName"}
                  value={lastName}
                  label={fields.lastName.label}
                  placeholder={fields.lastName.placeholder}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  error={errors.lastName && touched.lastName}
                  helperText={errors.lastName && touched.lastName ? errors.lastName : ""}
                />
              </Fragment>
            )}
          </PaperContent>
        )
      }}
    </Formik>
  );
};
