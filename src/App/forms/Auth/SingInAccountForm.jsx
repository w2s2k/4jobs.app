import React, { Fragment } from "react";
import Typography from "@material-ui/core/Typography";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Facebook from '../../assets/img/facebook.svg';
import Gmail from '../../assets/img/gmail.svg';
import { PaperContent } from "../../components/Layouts";
import { Formik } from "formik";
import * as yup from 'yup';
import { Link } from "react-router-dom";

export default ({ handleSubmit, fields, buttonText }) => {
  return (
    <Formik
      initialValues={
        Object.keys(fields).reduce((obj,field) =>{
          obj[field]='';
          return obj;
        },{})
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
        console.log("How you want to register?", { touched, errors, values, handleChange, isValid, dirty, handleBlur, handleSubmit })
        return (
          <PaperContent
            title={"How you want to register?"}
            description={"Authentication via mobile phone number or via email address"}
            actions={({classes})=>{
              return(
                <Fragment>
                  <Button
                    size="large"
                    fullWidth
                    variant="contained"
                    color="primary"
                    disabled={!(isValid && dirty)}
                    onClick={()=>handleSubmit(values)}
                  >
                    {buttonText}
                  </Button>
                </Fragment>
              )
            }}
            footer={({classes})=>(
                <Typography
                    className={classes.footerLink}
                    align="center"
                    variant="h5"
                    gutterBottom
                >
                    Already have an account? <Link to="/login"> Log In</Link>
                </Typography>
            )}
          >
            {({classes})=>(
              <TextField
                className={classes.field}
                fullWidth
                name={"userName"}
                value={values.userName}
                label={fields.userName.label}
                placeholder={fields.userName.placeholder}
                onChange={handleChange}
                error={!isValid}
                helperText={!isValid ? errors.userName : !dirty ? "we only accept Unitel T+ and CVMóvel numbers" : ""}
              />
            )}
          </PaperContent>
        )
      }}
    </Formik>
  );
};
