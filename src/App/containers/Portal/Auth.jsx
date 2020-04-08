import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';

import logo from "../../assets/img/logo.svg";

const useStyles = makeStyles((theme) => ({
    root: {
        display: 'flex',
        flexWrap: 'wrap',
        '& > *': {
            padding: theme.spacing(6),
            background: '#000000'
        },
    },
    description: {
        color: '#FAFAFA'
    },
    logo:{
        height: theme.spacing(6),
        marginTop: theme.spacing(7),
        marginBottom: theme.spacing(4),
    },
    signUpButton: {
        marginTop: theme.spacing(12),
    },
    signInpButton: {
        marginTop: theme.spacing(2),
    }
}));

export default function SimplePaper() {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <Paper elevation={3} >
                <img alt="logo" src={logo} className={classes.logo} />
                <Typography className={classes.description} align="center" variant="body1" component="p">
                    Mauris nec rhoncus iaculis tincidunt. <br />
                    Libero habitant purus, pretium amet dolor <br />
                     dolorac elementum lectus metus <br />
                     vestibulum sit.
                </Typography>

                <Button className={classes.signUpButton} size="large" fullWidth variant="contained" color="primary">
                    Sing Up
                </Button>

                <Button className={classes.signInpButton} size="large" fullWidth variant="outlined" color="secondary">
                    Log In
                </Button>
            </Paper>
        </div>
    );
}