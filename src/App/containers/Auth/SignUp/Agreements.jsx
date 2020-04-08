import React, { Fragment } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Link from '@material-ui/core/Link';

import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";



const useStyles = makeStyles((theme) => ({
    links: {
        marginBottom: theme.spacing(3),
    },
}));

export default {
    title: "Agreements",
    description: "Before creating your account, you must read and agree to our:",
    Component: function Agreements({ handleValid }) {
        const classes = useStyles();

        const handleChange = (event) => {
            handleValid(event.target.checked)
        };

        return (
            <Fragment>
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
            </Fragment>
        );
    }
}

