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

export default function DotsMobileStepper() {
    const classes = useStyles();
    const theme = useTheme();
    const [activeStep, setActiveStep] = React.useState(1);

    const handleBack = () => {
        setActiveStep(prevActiveStep => prevActiveStep - 1);
    };

    return (
        <MobileStepper
            variant="dots"
            steps={6}
            position="static"
            activeStep={activeStep}
            className={classes.root}
            backButton={
                <IconButton edge='start' size="small" onClick={handleBack} disabled={activeStep === 0}>
                    <ArrowBack style={{ fontSize: 35 }} />
                </IconButton>
            }
            nextButton={<IconButton disabled size="small" />}
        />
    );
}
