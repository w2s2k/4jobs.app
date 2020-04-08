import React, { Fragment } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Link from '@material-ui/core/Link';

import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Button from '@material-ui/core/Button';


const useStyles = makeStyles((theme) => ({
    links: {
        marginBottom: theme.spacing(3),
    },
    label: {
        fontStyle: 'normal',
        fontWeight: 'normal',
        lineHeight: '150%',
        fontSize: '16px',
    },
    actions: {
        marginTop: theme.spacing(2),
        paddingBottom: theme.spacing(4),
        [theme.breakpoints.down("sm")]: {
            position: "fixed",
            padding: theme.spacing(4),
            bottom: 0,
            left: 0,
            right: 0,
        },
    },
}));

export default {
    title: "Agreements",
    description: "Before creating your account, you must read and agree to our:",
    Component: ({ valid,handleValid, handleNext }) => {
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
    }
}

