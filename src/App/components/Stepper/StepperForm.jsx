import React, { Fragment } from 'react'
import Typography from "@material-ui/core/Typography";

import useStyles from "./styles";

export default ({ title, description, children})=>{
    const classes = useStyles();
    return (
        <Fragment>
            <Typography
                className={classes.title}
                align="left"
                variant="h3"
                gutterBottom
            >
                {title}
            </Typography>
            <Typography
                className={classes.description}
                variant="h6"
                align="left"
                gutterBottom
            >
                {description}
            </Typography>
            {children}
        </Fragment>
    )
}