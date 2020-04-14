import React, { Fragment } from "react";
import Button from '@material-ui/core/Button';

import { PaperContent } from "../../components/Layouts";
import { Avatar } from "../../components/ProfilePhoto";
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
      {({ touched, errors, values, setFieldValue, isValid, dirty, handleBlur }) => {
        console.log("Let’s work on your profile photo", { touched, errors, values, isValid, dirty, handleBlur, handleSubmit })
        const { photo } = values;
        return (
          <PaperContent
            title={"Let’s work on your profile photo"}
            description={"If you want to add a profile photo  try a good facial photo as this will be seen by many people and companies."}
            actions={() => {
              return (
                <Fragment>
                  <Button
                    size="large"
                    fullWidth
                    variant="contained"
                    color="primary"
                    disabled={!isValid}
                    onClick={() => handleSubmit(values)}
                  >
                    {buttonText}
                  </Button>
                </Fragment>
              )
            }}
          >
            {() => (
              <Fragment>
                <Avatar 
                  src={photo}
                  updateSrc={(src)=>setFieldValue('photo',src)}
                />
              </Fragment>
            )}
          </PaperContent>
        )
      }}
    </Formik>
  );
};
