import React, { Fragment } from "react";
import Typography from "@material-ui/core/Typography";
import Link from '@material-ui/core/Link';

import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Button from '@material-ui/core/Button';

export default {
  title: "Agreements",
  description: "Before creating your account, you must agree to our:",
  Component: ({  handleNext, classes }) => {

    console.log("Agreements",{handleNext, classes })
    const [valid, setValid] = React.useState(false);

    const handleChange = (event) => {
      setValid(event.target.checked);
    };

    return (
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
                checked={valid}
                onChange={handleChange}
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
      </Fragment>
    );
  },
};

