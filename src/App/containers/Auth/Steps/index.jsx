import React, { Fragment } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import Link from '@material-ui/core/Link';
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Button from '@material-ui/core/Button';
import {Stepper} from '../../../../components'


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
    textAlign: "center",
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
  title:{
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

export default function SimplePaper() {
  const classes = useStyles();

  const [state, setState] = React.useState({
    agree: false,
  });

  const handleChange = (event) => {
    setState({ ...state, [event.target.name]: event.target.checked });
  };

  const { agree } = state;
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
          <Stepper initStep={1} steps={["Select campaign settings", "Create an ad group", "Create an ad"]} />
          <Typography
            className={classes.title}
            align="left"
            variant="h2" 
            gutterBottom
          >
            Agreements
          </Typography>
          <Typography
            className={classes.description}
            variant="subtitle1"
            align='left'
            gutterBottom
          >
            Before creating your account, you must read and agree to our:
          </Typography>
          <List dense className={classes.links}>
            <ListItem disableGutters>
              <Link >Terms of Use</Link>
            </ListItem>
            <ListItem disableGutters>
              <Link >Privacy Policy</Link>
            </ListItem>
            <ListItem disableGutters>
              <Link >Acceptable Use Policy</Link>
            </ListItem>
          </List>
          <FormGroup>
            <FormControlLabel
              control={<Checkbox color="primary" name="agree" onChange={handleChange} />}
              label={
                <Typography
                  className={classes.label}
                  variant="subtitle2"
                  align='left'
                  gutterBottom
                >
                  "I agree to 4Jobs’s Terms of Use, Privacy Policy, and Acceptable Use Policy."
                  </Typography>
              }
            />
          </FormGroup>
          <div className={classes.actions}>
            <Button
              size="large"
              fullWidth
              variant="contained"
              color="primary"
              disabled={!agree}
            >
              I agree
              </Button>
          </div>
        </Paper>
      </Grid>
    </Grid>
  );
}
