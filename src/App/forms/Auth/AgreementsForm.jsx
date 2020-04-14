import React, { Fragment } from "react";
import Typography from "@material-ui/core/Typography";
import Button from '@material-ui/core/Button';
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Link from '@material-ui/core/Link';
import { PaperContent } from "../../components/Layouts";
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
      {({ touched, errors, values, handleChange, isValid, dirty, handleBlur }) => {
        console.log("Agreements", { touched, errors, values, handleChange, isValid, dirty, handleBlur, handleSubmit })
        const [agreement, setAgreement] = React.useState(false);

        const handleCheck = (event) => {
          setAgreement(event.target.checked);
        };
        return (
          <PaperContent
            title={"Agreements"}
            description={"Before creating your account, you must agree to our:"}
            actions={({ classes }) => {
              return (
                <Fragment>
                  <Button
                    size="large"
                    fullWidth
                    variant="contained"
                    color="primary"
                    disabled={!agreement}
                    onClick={() => handleSubmit(values)}
                  >
                    {buttonText}
                  </Button>
                </Fragment>
              )
            }}
          >
            {({ classes }) => (
              <Fragment>
                <List className={classes.links}>
                  <ListItem disableGutters>
                    <Link>Terms of Use</Link>
                  </ListItem>
                  <ListItem disableGutters>
                    <Link>Privacy Policy</Link>
                  </ListItem>
                  <ListItem disableGutters>
                    <Link>Acceptable Use Policy</Link>
                  </ListItem>
                </List>
                <FormGroup>
                  <FormControlLabel
                    labelPlacement="end"
                    control={
                      <Checkbox
                        color="primary"
                        name="agree"
                        checked={agreement}
                        onChange={handleCheck}
                      />
                    }
                    label={
                      <Typography
                        className={classes.agree}
                        variant="subtitle2"
                        align="left"
                        gutterBottom
                      >
                        I agree to 4Jobs’s Terms of Use, Privacy Policy, and
                        Acceptable Use Policy."
                      </Typography>
                    }
                  />
                </FormGroup>
              </Fragment>
            )}
          </PaperContent>
        )
      }}
    </Formik>
  );
};
