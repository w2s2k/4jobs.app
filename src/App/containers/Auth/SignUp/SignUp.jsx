import React from "react";
import useStyles from "./styles";

import IconButton from "@material-ui/core/IconButton";
import ArrowBack from "@material-ui/icons/ArrowBack";
import { Link as L } from "react-router-dom";
import { Layouts } from "../../../components";
import { Formik } from "formik";
import { Stepper } from "../../../components";
import * as yup from 'yup';

export default ({ account, steps, fields })=> {
  console.log("Signup", { account, steps, fields })
    const classes = useStyles();
    

    const [activeStep, setActiveStep] = React.useState(0);

    const handleBack = () => {
      setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleNext = () => {
      setActiveStep((prevActiveStep) => {
        let nextActiveStep = prevActiveStep;
        console.log({ nextActiveStep, total: steps.length });
        if (steps.length > prevActiveStep + 1) {
          nextActiveStep = prevActiveStep + 1;
        }
        return nextActiveStep;
      });
    };

    const step = steps[activeStep];
    const FormComponent = step["Component"];
    
    return (
      <Layouts.CenterPaper
        title={step.title}
        description={step.description}
        header={() => {
          if (activeStep === 0){
            return (<L to="/">
              <IconButton edge="start" size="small">
                <ArrowBack className={classes.backArrow} />
              </IconButton>
            </L>)
          }else{
            return (
              <Stepper
                handleBack={handleBack}
                activeStep={activeStep}
                steps={steps}
                classes={{ backArrow: classes.backArrow }}
              />
            )
          }
        }}
      >
        <Formik
          initialValues={account}
          enableReinitialize={false}
          validationSchema={step.validationSchema}
        >
          {({ touched, errors, values, handleChange, isValid, dirty, handleBlur, handleSubmit }) => {
            return(
              <FormComponent
                values={values}
                touched={touched}
                errors={errors}
                fields={fields}
                classes={classes}
                isValid={isValid}
                dirty={dirty}
                handleNext={handleNext}
                handleChange={handleChange}
                handleBlur={handleBlur}
                handleSubmit={handleSubmit}
              />
            );
          }}
        </Formik>
      </Layouts.CenterPaper>
    );
}

