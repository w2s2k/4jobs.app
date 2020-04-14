import React, { Fragment, useState } from "react";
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

const STEP_TEXT = {
    NEXT: 'Continue',
    FINISH: 'Finish',
}

export default function DotsMobileStepper({ handleSubmit = () => { return null }, handleUpdate = (data) => { return null }, activeIndex=0,steps}) {

    const [activeStep, setActiveStep] = useState(activeIndex);

    const [nextButtonText, setnextButtonText] = useState(STEP_TEXT.NEXT);

    const handleBack = () => {
        setActiveStep(prevActiveStep => prevActiveStep - 1);
    };

    const handleNext = (data={}) => {
        setActiveStep(prevActiveStep => {
            handleUpdate(data);
            let nextActiveStep = prevActiveStep;
            if (steps.length > prevActiveStep + 1) {
                nextActiveStep = prevActiveStep + 1;
            }else{
                handleSubmit();
            }
            
            if (steps.length===(nextActiveStep+1)){
                setnextButtonText(STEP_TEXT.FINISH);
            }
            if (steps.length < nextActiveStep) {
                setnextButtonText(STEP_TEXT.FINISH);
            }

            return nextActiveStep;
        });

    };

    console.log("DotsMobileStepper", { steps })
    const classes = useStyles();
    const StepComponent = React.Children.map(steps[activeStep], child =>
        React.cloneElement(child, { handleSubmit: handleNext, buttonText: nextButtonText, })
    );
    return (
        <Fragment>
            <MobileStepper
                variant={'dots'}
                steps={steps.length}
                position="static"
                activeStep={activeStep}
                className={classes.root}
                backButton={activeStep ?
                    <IconButton edge='start' size="small" onClick={handleBack} >
                        <ArrowBack className={classes.backArrow} />
                    </IconButton>
                    : <IconButton edge='start' size="small" style={{opacity:0}} disabled>
                        <ArrowBack className={classes.backArrow} />
                    </IconButton>
                }
                nextButton={<IconButton disabled size="small" />}
            />
            {StepComponent}
        </Fragment>
    );
}
