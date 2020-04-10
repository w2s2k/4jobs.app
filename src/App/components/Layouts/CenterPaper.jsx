import React from "react";
import useStyles from "./styles";

import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";

export default ({ title, description, header, children, footer}) => {
    console.log({ title, description, header, children, footer })
    const classes = useStyles();
    return (
        <Grid
            container
            direction="column"
            justify="center"
            alignItems="center"
            spacing={0}
            className={classes.root}
        >
            <Grid item container justify="center" xs={12} md={4} lg={4} xl={3}>
                <Paper className={classes.paper} elevation={3}>
                    {header()}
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
                    <div className={classes.content}>
                        {children}
                    </div>
                </Paper>
            </Grid>
        </Grid>
    );
}

