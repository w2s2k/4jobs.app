import React from "react";
import useStyles from "../styles";

import IconButton from "@material-ui/core/IconButton";
import ArrowBack from "@material-ui/icons/ArrowBack";
import AddAPhotoIcon from "@material-ui/icons/AddAPhoto";
import Avatar from "@material-ui/core/Avatar";

import { Link as L } from "react-router-dom";
import { Layouts } from "../../../components";
import { Formik } from "formik";
import { Stepper } from "../../../components";

export default ({ account, steps, registerUser,errors }) => {
  console.log("activeStep", { account, steps, registerUser });
  const classes = useStyles();


  const [activeStep, setActiveStep] = React.useState(0);

  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1);
  };

  const handleNext =  () => {
    setActiveStep(prevActiveStep => {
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
  console.log("SignUp", { errors });
  const stateErrors = errors;
  return (
    <Layouts.CenterPaper
      title={step.title.replace("{displayName}", account.displayName)}
      description={step.description}
      header={() => {
        if (activeStep === 0) {
          return (
            <L to="/">
              <IconButton edge="start" size="small">
                <ArrowBack className={classes.backArrow} />
              </IconButton>
            </L>
          );
        }else if (steps.length > activeStep + 1) {
            return (
              <Stepper
                handleBack={handleBack}
                activeStep={activeStep}
                steps={steps}
                classes={{ backArrow: classes.backArrow }}
              />
            );
        } else {
          return (
            <div className={classes.avatarWrapper}>
              <Avatar alt={account.displayName} src={account.photo}>
                {!account.photo && (
                  <AddAPhotoIcon className={classes.avatarIcon} />
                )}
              </Avatar>
            </div>
          );
        }
      }}
    >
      <Formik
        initialValues={account}
        validationSchema={step.validationSchema}
        onSubmit={async values => {
          const result = await registerUser(values);
          console.log({ values, steps, result });
          if(result){
            const errorKeys = Object.keys(result);
            steps.forEach((step,index) =>{
              if(step.fields){
                  const stepFieldKeys = Object.keys(step.fields);
                  if(stepFieldKeys.some(r=> errorKeys.indexOf(r) >= 0)){
                    console.log("STEP WITH ERROR ",{index});
                    setActiveStep(index);
                  }
              }
           });
         }
         handleNext();
        }}
      >
        {({
          setFieldValue,
          touched,
          errors,
          values,
          handleChange,
          isValid,
          dirty,
          handleBlur,
          handleSubmit
        }) => {
          errors = { ...errors,...stateErrors };
          console.log(step.title, {
            touched,
            errors,
            values,
            isValid,
            dirty
          });
          return (
            <FormComponent
              values={values}
              touched={touched}
              errors={errors}
              fields={step.fields}
              classes={classes}
              isValid={isValid}
              dirty={dirty}
              stateErrors={stateErrors}
              handleNext={handleNext}
              handleChange={handleChange}
              handleBlur={handleBlur}
              handleSubmit={handleSubmit}
              setFieldValue={setFieldValue}
            />
          );
        }}
      </Formik>
    </Layouts.CenterPaper>
  );
};

