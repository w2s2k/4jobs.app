import React, { Fragment } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Link from '@material-ui/core/Link';

import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';

import Facebook from '../../../assets/img/facebook.svg';
import Gmail from '../../../assets/img/gmail.svg';

const useStyles = makeStyles((theme) => ({
    field: {
        width: '100%',
        marginBottom: theme.spacing(2),
    },
    description: {
        fontStyle: 'normal',
        fontWeight: 'normal',
        lineHeight: '150%',
        fontSize: '18px',
        color: '#919095',
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    social: {
        display: "flex"
    },
    gmail:{
        marginLeft: theme.spacing(1),
    },
    actions: {
        marginTop: theme.spacing(2),
        paddingBottom: theme.spacing(4),
        [theme.breakpoints.down("sm")]: {
            position: "absolute",
            padding: theme.spacing(4),
            bottom: 0,
            left: 0,
            right: 0,
        },
    },
}));

export default {
    title: "Verify your account",
    description: "We have sent a 4 digit code via text message. Please enter it below.",
    Component: ({ valid, handleValid, handleNext }) => {
        const classes = useStyles();

        return (
            <Fragment>
                <TextField className={classes.field} id="standard-basic" label="Confirm Code" placeholder="Enter the code you received here"/>
                <div className={classes.actions}>
                    <Button
                        size="large"
                        fullWidth
                        variant="contained"
                        color="primary"
                        onClick={handleNext}
                        disabled={!valid}
                    >
                        Verify Code
                    </Button>
                </div>
            </Fragment>
        );
    }
}

