import React from "react";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import MobileStepper from "@material-ui/core/MobileStepper";
import IconButton from "@material-ui/core/IconButton";
import KeyboardArrowLeft from "@material-ui/icons/KeyboardArrowLeft";
import ArrowBack from "@material-ui/icons/ArrowBack";

const useStyles = makeStyles({
    root: {
        flexGrow: 1,
        background: "transparent",
        paddingLeft: 0,
        paddingRight: 0,
    }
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
                    <ArrowBack style={{ fontSize: 35 }} />
                </IconButton>
                : <IconButton disabled size="small" />
            }
            nextButton={<IconButton disabled size="small" />}
        />
    );
}
