import React, { Fragment } from 'react'
import Typography from "@material-ui/core/Typography";

import useStyles from "./styles";

export default ({ title, description, children, actions, footer }) => {
    const classes = useStyles();
    return (
        <Fragment>
            <header className={classes.header}>
                <Typography
                    className={classes.title}
                    align="left"
                    variant="h3"
                    gutterBottom
                >
                    {title}
                </Typography>
                {description && <Typography
                    className={classes.description}
                    variant="h6"
                    align="left"
                    gutterBottom
                >
                    {description}
                </Typography>}
            </header>
            <main className={classes.content}>
                {children({classes})}
            </main>
            {actions && <section className={classes.actions}>
                {actions({ classes })}
            </section>}
            {footer && <footer className={classes.footer}>
                {footer({ classes })}
            </footer>}
        </Fragment>
    )
}