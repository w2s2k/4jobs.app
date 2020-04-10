import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import MobileStepper from "@material-ui/core/MobileStepper";
import IconButton from "@material-ui/core/IconButton";
import ArrowBack from "@material-ui/icons/ArrowBack";

const useStyles = makeStyles({
    root: {
        flexGrow: 1,
        background: "transparent",
        padding: 0,
    },
    backArrow: {
        fontSize: 25,
        color: "black"
    },
});

export default function DotsMobileStepper({ activeStep, steps, handleBack}) {
    const classes = useStyles();
    const maxSteps = steps.length;
    return (
        <MobileStepper
            variant={activeStep===0 ? '' : 'dots'}
            steps={maxSteps}
            position="static"
            activeStep={activeStep}
            className={classes.root}
            backButton={ activeStep ?
                <IconButton edge='start' size="small" onClick={handleBack} disabled={activeStep === 0}>
                    <ArrowBack className={classes.backArrow} />
                </IconButton>
                : <IconButton disabled size="small" />
            }
            nextButton={<IconButton disabled size="small" />}
        />
    );
}
