import React, { Fragment } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';

import Facebook from '../../../assets/img/facebook.svg';
import Gmail from '../../../assets/img/gmail.svg';

const useStyles = makeStyles((theme) => ({
    field: {
        width: '100%',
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
            position: "relative",
            bottom: 0,
            left: 0,
            right: 0,
        },
    },
}));

export default {
    title: "How you want to register?",
    description: "Authentication via mobile phone number or via email address",
    Component: ({ valid, handleValid, handleNext }) => {
        const classes = useStyles();
        return (
            <Fragment>
                <TextField className={classes.field} id="standard-basic" label="Email or Phone Number" placeholder="Enter your email or phone number"/>
                <div className={classes.actions}>
                    <Button
                        size="large"
                        fullWidth
                        variant="contained"
                        color="primary"
                        onClick={handleNext}
                        disabled={!valid}
                    >
                        Next
                    </Button>
                    <Typography
                        className={classes.description}
                        variant="subtitle1"
                        align='center'
                        gutterBottom
                    >
                        or Sign Up with
                    </Typography>
                    <div className={classes.social}>
                        <Button startIcon={<img alt="logo" src={Facebook}/>} fullWidth size="large" variant="outlined" color="primary">Facebook</Button>
                        <Button className={classes.gmail} startIcon={<img alt="logo" src={Gmail}/>} fullWidth size="large" variant="outlined" color="primary">Gmail</Button>
                    </div>
                </div>
            </Fragment>
        );
    }
}

