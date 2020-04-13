import React, { Fragment } from "react";
import Button from '@material-ui/core/Button';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import Grid from "@material-ui/core/Grid";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import { PasswordField} from '../../../components'

export default {
  title: "Pick a password",
  fields: ['password'],
  description:
    "Please create a password using the security guides lines below.",
  Component: ({ values, errors, touched, fields, handleBlur, handleChange, isValid, handleNext, classes }) => {
    const {password} = values;

    const validation = {
      lowercase: /^(?=.*[a-z])[A-Za-z\d@$!%*?&]{1,}$/.test(password),
      uppercase: /^(?=.*[A-Z])[A-Za-z\d@$!%*?&]{1,}$/.test(password),
      numbers: /^(?=.*\d)[A-Za-z\d@$!%*?&]{1,}$/.test(password),
      min8: /^[A-Za-z\d@$!%*?&]{8,}$/.test(password),
    };
    return (
      <Fragment>
        <div className={classes.content}>
          <PasswordField
            classes={classes}
            name={"password"}
            value={password}
            label={fields.password.label}
            placeholder={fields.password.placeholder}
            onBlur={handleBlur}
            onChange={handleChange}
            error={errors.firstName && touched.firstName ? true : false}
            helperText={
              errors.firstName && touched.firstName ? errors.firstName : ""
            }
          />
          <div className={classes.instructions}>
            <Grid container>
              <Grid item xs={6} sm={6}>
                <ListItem disableGutters>
                  <ListItemIcon className={classes.itemIcon}>
                    <CheckCircleIcon
                      color={validation.lowercase ? "primary" : "inherit"}
                    />
                  </ListItemIcon>
                  <ListItemText primary="lowercase" />
                </ListItem>
              </Grid>
              <Grid item xs={6} sm={6}>
                <ListItem disableGutters>
                  <ListItemIcon className={classes.itemIcon}>
                    <CheckCircleIcon
                      color={validation.uppercase ? "primary" : "inherit"}
                    />
                  </ListItemIcon>
                  <ListItemText primary="uppercase" />
                </ListItem>
              </Grid>
              <Grid item xs={6} sm={6}>
                <ListItem disableGutters>
                  <ListItemIcon className={classes.itemIcon}>
                    <CheckCircleIcon
                      color={validation.numbers ? "primary" : "inherit"}
                    />
                  </ListItemIcon>
                  <ListItemText primary="numbers (0-9)" />
                </ListItem>
              </Grid>
              <Grid item xs={6} sm={6}>
                <ListItem disableGutters>
                  <ListItemIcon className={classes.itemIcon}>
                    <CheckCircleIcon
                      color={validation.min8 ? "primary" : "inherit"}
                    />
                  </ListItemIcon>
                  <ListItemText primary="8+ characters" />
                </ListItem>
              </Grid>
            </Grid>
          </div>
        </div>
        <div className={classes.actions}>
          <Button
            size="large"
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleNext}
            disabled={!(touched.password && isValid)}
          >
            Continue
          </Button>
        </div>
      </Fragment>
    );
  },
};

