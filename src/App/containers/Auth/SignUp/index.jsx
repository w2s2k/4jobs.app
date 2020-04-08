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


const useStyles = makeStyles((theme) => ({
  root: {
    height: "100%",
  },
  logo: {
    height: theme.spacing(6),
    marginTop: theme.spacing(6),
    marginBottom: theme.spacing(7),
  },
  actions: {
    marginTop: theme.spacing(9),
    [theme.breakpoints.down("sm")]: {
      position: "absolute",
      padding: theme.spacing(4),
      bottom: 0,
      left: 0,
      right: 0,
    },
  },
  signInpButton: {
    marginTop: theme.spacing(2),
  },
  paper: {
    padding: theme.spacing(4),
    [theme.breakpoints.down("sm")]: {
      borderRadius: 0,
    },
  },
  description: {
    fontStyle: 'normal',
    fontWeight: 'normal',
    lineHeight: '150%',
    fontSize: '20px',
    color: '#919095'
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
    const steps = [
      {
        title: Agreements['title'],
        description: Agreements['description'],
        Component: Agreements['Component']
      },
      {
        title: Agreements['title'],
        description: Agreements['description'],
        Component: Agreements['Component']
      },
    ];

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
        return nextActiveStep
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
      <Grid item container justify="center" xs={12} md={4} lg={4} xl={3}>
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
          <Component handleValid={handleValid} />
          <div className={classes.actions}>
            <Button
              size="large"
              fullWidth
              variant="contained"
              color="primary"
              onClick={handleNext}
              disabled={!valid}
            >
              I agree
              </Button>
          </div>
        </Paper>
      </Grid>
    </Grid>;
  },
};
