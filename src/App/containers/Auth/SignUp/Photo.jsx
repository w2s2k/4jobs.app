import React, { Fragment } from "react";
import { makeStyles } from "@material-ui/core/styles";

import Button from '@material-ui/core/Button';
import AddAPhotoIcon from '@material-ui/icons/AddAPhoto';
import Avatar from '@material-ui/core/Avatar';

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
    photo: {
        width: theme.spacing(10),
        height: theme.spacing(10),
    },
    root:{
        marginTop: theme.spacing(5),
        marginBottom: theme.spacing(5),
        alignItems: 'center',
        justifyContent: 'center',
        display: 'flex',
    }
}));

export default {
    title: "Let’s work on your profile photo",
    description: "Please add a good heashot because this will be seen many many people and businesses.",
    Component: ({ valid, handleValid, handleNext }) => {
        const classes = useStyles();

        return (
            <Fragment>
                <div className={classes.root}>
                    <Avatar color="primary" className={classes.photo}>
                        <AddAPhotoIcon />
                    </Avatar>
                </div>
                <div className={classes.actions}>
                    <Button
                        size="large"
                        fullWidth
                        variant="contained"
                        color="primary"
                        onClick={handleNext}
                        disabled={!valid}
                    >
                        Submit Photo
                    </Button>
                </div>
            </Fragment>
        );
    }
}

