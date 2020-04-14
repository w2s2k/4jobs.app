import React, { Fragment } from "react";
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import Grid from "@material-ui/core/Grid";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import { PasswordField } from '../../components'
import Button from '@material-ui/core/Button';
import { PaperContent } from "../../components/Layouts";
import { Formik } from "formik";
import * as yup from 'yup';

import {
  makeStyles
} from "@material-ui/core/styles";

const useStyles =  makeStyles((theme) => ({
  instructions: {
    marginTop: theme.spacing(2),
    flexGrow: 1,
    '& .MuiListItem-root': {
      paddingBottom: 0,
      paddingTop: 5,
    }
  },
}));

export default ({ handleSubmit, fields, buttonText }) => {
  const classes = useStyles();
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
        console.log("Pick a password", { touched, errors, values, handleChange, isValid, dirty, handleBlur, handleSubmit })
        
        const { password } = values;

        const validation = {
          lowercase: /^(?=.*[a-z])[A-Za-z\d@$!%*?&]{1,}$/.test(password),
          uppercase: /^(?=.*[A-Z])[A-Za-z\d@$!%*?&]{1,}$/.test(password),
          numbers: /^(?=.*\d)[A-Za-z\d@$!%*?&]{1,}$/.test(password),
          min8: /^[A-Za-z\d@$!%*?&]{8,}$/.test(password),
        };

        return (
          <PaperContent
            title={"Pick a password"}
            description={"Please create a password using the security guides lines below."}
            actions={() => {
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
            {() => (
              <Fragment>
                <PasswordField
                  classes={classes}
                  name={"password"}
                  value={password}
                  label={fields.password.label}
                  placeholder={fields.password.placeholder}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  error={errors.password && touched.password}
                />
                <div className={classes.instructions}>
                  <Grid container>
                    <Grid item xs={6} sm={6}>
                      <ListItem disableGutters>
                        <ListItemIcon>
                          <CheckCircleIcon
                            color={validation.lowercase ? "primary" : "inherit"}
                          />
                        </ListItemIcon>
                        <ListItemText primary="lowercase" />
                      </ListItem>
                    </Grid>
                    <Grid item xs={6} sm={6}>
                      <ListItem disableGutters>
                        <ListItemIcon>
                          <CheckCircleIcon
                            color={validation.uppercase ? "primary" : "inherit"}
                          />
                        </ListItemIcon>
                        <ListItemText primary="uppercase" />
                      </ListItem>
                    </Grid>
                    <Grid item xs={6} sm={6}>
                      <ListItem disableGutters>
                        <ListItemIcon>
                          <CheckCircleIcon
                            color={validation.numbers ? "primary" : "inherit"}
                          />
                        </ListItemIcon>
                        <ListItemText primary="numbers (0-9)" />
                      </ListItem>
                    </Grid>
                    <Grid item xs={6} sm={6}>
                      <ListItem disableGutters>
                        <ListItemIcon>
                          <CheckCircleIcon
                            color={validation.min8 ? "primary" : "inherit"}
                          />
                        </ListItemIcon>
                        <ListItemText primary="8+ characters" />
                      </ListItem>
                    </Grid>
                  </Grid>
                </div>
              </Fragment>
            )}
          </PaperContent>
        )
      }}
    </Formik>
  );
};
