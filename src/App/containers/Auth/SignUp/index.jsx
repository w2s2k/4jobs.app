import React, { Fragment } from "react";
import HomeIcon from "@material-ui/icons/Home";
import { makeStyles } from "@material-ui/core/styles";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import ArrowBack from "@material-ui/icons/ArrowBack";
import Button from '@material-ui/core/Button';
import {
  Link as L
} from "react-router-dom";

import { Stepper } from '../../../components'
import Grid from '@material-ui/core/Grid'
import Agreements from './Agreements';
import Account from './Account';
import Name from './Name';
import Password from './Password';
import VerifyAccount from './VerifyAccount';
import Photo from './Photo';


const useStyles = makeStyles((theme) => ({
  root: {
    height: "100%",
  },
  logo: {
    height: theme.spacing(6),
    marginTop: theme.spacing(6),
    marginBottom: theme.spacing(7),
  },
  signInpButton: {
    marginTop: theme.spacing(2),
  },
  paper: {
    paddingTop: theme.spacing(2),
    paddingLeft: theme.spacing(4),
    paddingRight: theme.spacing(4),
    [theme.breakpoints.down("sm")]: {
      borderRadius: 0,
      height:"100%"
    },
  },
  description: {
    fontStyle: 'normal',
    fontWeight: 'normal',
    lineHeight: '150%',
    fontSize: '20px',
    color: '#919095',
    marginBottom: theme.spacing(3),
  },
  title: {
    marginTop: theme.spacing(2),
    fontStyle: 'normal',
    fontWeight: 'bold',
    lineHeight: '47px',
    fontSize: '40px'
  },
  label: {
    fontStyle: 'normal',
    fontWeight: 'normal',
    lineHeight: '150%',
    fontSize: '16px',
  },
  links: {
    marginBottom: theme.spacing(3),
  },
}));

export default {
  title: "Sign Up",
  path: "signup",
  Icon: HomeIcon,
  Component: () => {
    const classes = useStyles();
    
    const steps = [Agreements, Name, Account, Password, VerifyAccount, Photo].map((step)=>{
      return {
        title: step['title'],
        description: step['description'],
        Component: step['Component']
      }
    });

    const [valid, setValid] = React.useState(false);

    const [activeStep, setActiveStep] = React.useState(0);

    const handleBack = () => {
      setActiveStep(prevActiveStep => prevActiveStep - 1);
    };

    const handleNext = () => {
      setActiveStep(prevActiveStep => {
        let nextActiveStep = prevActiveStep;
        console.log({ nextActiveStep, total: steps.length })
        if (steps.length > prevActiveStep + 1){
          nextActiveStep = prevActiveStep + 1;
        }
        return nextActiveStep;
      });
    };

    const handleValid = (isVAlid) => {
      setValid(valid => isVAlid);
    };

    const Component = steps[activeStep]['Component'];
    return <Grid
      container
      direction="column"
      justify="center"
      alignItems="center"
      spacing={0}
      className={classes.root}
    >
      <Grid item container justify="center" xs={12} md={3} lg={3} xl={3}>
        <Paper className={classes.paper} elevation={3}>
          {activeStep===0 &&
            <L to="/">
              <IconButton edge='start' size="small" >
                <ArrowBack style={{ fontSize: 35 }} />
              </IconButton>
            </L>
          }
          {activeStep!==0 &&
            <Stepper handleBack={handleBack} activeStep={activeStep} steps={steps} />
          }
          <Typography
            className={classes.title}
            align="left"
            variant="h2"
            gutterBottom
          >
            {steps[activeStep]['title']}
          </Typography>
          <Typography
            className={classes.description}
            variant="subtitle1"
            align='left'
            gutterBottom
          >
            {steps[activeStep]['description']}
                    </Typography>
          <Component valid={valid} handleNext={handleNext} handleValid={handleValid} />
        </Paper>
      </Grid>
    </Grid>;
  },
};
