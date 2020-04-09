import React from "react";
import useStyles from "./styles";

import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import ArrowBack from "@material-ui/icons/ArrowBack";
import { Link as L } from "react-router-dom";
import { Stepper } from "../../../components";
import Grid from "@material-ui/core/Grid";
import { Formik } from "formik";

import Agreements from "./Agreements";
import Account from "./Account";
import Name from "./Name";
import Password from "./Password";
import VerifyAccount from "./VerifyAccount";
import Photo from "./Photo";




export default ({ user, fields, loading, errors, redirect, validationSchema })=> {
  
    const classes = useStyles();
    console.log({ user, loading, errors, redirect, validationSchema });
    
    const steps = [
      Agreements,
      Name,
      Account,
      Password,
      VerifyAccount,
      Photo,
    ].map((step) => {
      return {
        title: step["title"],
        description: step["description"],
        Component: step["Component"],
      };
    });

    const [valid, setValid] = React.useState(false);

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

    const handleValid = (isVAlid) => {
      setValid((valid) => isVAlid);
    };

    const FormComponent = steps[activeStep]["Component"];
    return (
      <Grid
        container
        direction="column"
        justify="center"
        alignItems="center"
        spacing={0}
        className={classes.root}
      >
        <Grid item container justify="center" xs={12} md={4} lg={4} xl={3}>
          <Paper className={classes.paper} elevation={3}>
            {activeStep === 0 && (
              <L to="/">
                <IconButton edge="start" size="small">
                  <ArrowBack className={classes.backArrow} />
                </IconButton>
              </L>
            )}
            {activeStep !== 0 && (
              <Stepper
                handleBack={handleBack}
                activeStep={activeStep}
                steps={steps}
                classes={{ backArrow: classes.backArrow }}
              />
            )}
            <Typography
              className={classes.title}
              align="left"
              variant="h3"
              gutterBottom
            >
              {steps[activeStep]["title"]}
            </Typography>
            <Typography
              className={classes.description}
              variant="h6"
              align="left"
              gutterBottom
            >
              {steps[activeStep]["description"]}
            </Typography>
            <Formik
              initialValues={user}
              enableReinitialize
              validationSchema={validationSchema}
              render={({ touched, errors, values, handleChange, handleBlur, handleSubmit }) => (
                  <FormComponent
                    user={user}
                    values={values}
                    touched={touched}
                    errors={errors}
                    fields={fields}
                    classes={classes}
                    valid={valid}
                    handleNext={handleNext}
                    handleValid={handleValid}
                    handleChange={handleChange}
                    handleBlur={handleBlur}
                    handleSubmit={handleSubmit}
                    validationSchema={validationSchema}
                  />
              )}
            />
          </Paper>
        </Grid>
      </Grid>
    );
}

