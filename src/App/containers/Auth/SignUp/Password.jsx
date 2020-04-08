import React, { Fragment } from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import Grid from "@material-ui/core/Grid";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";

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
            position: "relative",
            bottom: 0,
            left: 0,
            right: 0,
        },
    },
    instructions:{
        flexGrow: 1
    },
    itemIcon:{
        minWidth: 25
    }
}));

export default {
    title: "Pick a password",
    description: "Please create a password using the security guides lines below.",
    Component: ({ valid, handleValid, handleNext }) => {
        const classes = useStyles();

        return (
            <Fragment>
                <TextField className={classes.field} id="standard-basic" label="Password" placeholder="Enter a strong password"/>
                <div className={classes.instructions}>
                    <Grid container>
                        <Grid item xs={6} sm={6}>
                            <ListItem disableGutters>
                                <ListItemIcon className={classes.itemIcon}>
                                    <CheckCircleIcon />
                                </ListItemIcon>
                                <ListItemText primary="lowercase" />
                            </ListItem>
                        </Grid>
                        <Grid item xs={6} sm={6}>
                            <ListItem disableGutters>
                                <ListItemIcon className={classes.itemIcon}>
                                    <CheckCircleIcon />
                                </ListItemIcon>
                                <ListItemText primary="uppercase" />
                            </ListItem>
                        </Grid>
                        <Grid item xs={6} sm={6}>
                            <ListItem disableGutters>
                                <ListItemIcon className={classes.itemIcon}>
                                    <CheckCircleIcon />
                                </ListItemIcon>
                                <ListItemText primary="numbers (0-9)" />
                            </ListItem>
                        </Grid>
                        <Grid item xs={6} sm={6}>
                            <ListItem disableGutters>
                                <ListItemIcon className={classes.itemIcon}>
                                    <CheckCircleIcon />
                                </ListItemIcon>
                                <ListItemText primary="8+ characters" />
                            </ListItem>
                        </Grid>
                    </Grid>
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
                        Next
                    </Button>
                </div>
            </Fragment>
        );
    }
}

