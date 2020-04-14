import React, { useContext, Fragment } from 'react';
import { Link } from "react-router-dom";
import { Formik } from "formik";
import * as yup from 'yup';


import TextField from '@material-ui/core/TextField';
import { Typography } from "@material-ui/core";
import Button from '@material-ui/core/Button';

import { CenterPaper, PaperContent } from "../../components/Layouts";
import { PasswordField } from "../../components";
import LogInProvider from './Context';
import { LogInContext } from './Context';

import Facebook from '../../assets/img/facebook.svg';
import Gmail from '../../assets/img/gmail.svg';


const LogIn = () => {
    const { updateFormData, fields } = useContext(LogInContext);
    return (
        <CenterPaper>
            <Formik
                initialValues={
                    Object.keys(fields).reduce((obj, field) => {
                    obj[field] = '';
                    return obj;
                    }, {})
                }
                validationSchema={
                    yup.object().shape(
                    Object.keys(fields).reduce((obj, key) => {
                        obj[key] = fields[key]["yup"].label(fields[key]["label"]);
                        return obj;
                    }, {})
                    )
                }
                >
                {({ touched, errors, values, handleChange, isValid, dirty, handleBlur, handleSubmit }) => {
                console.log("Log In", { touched, errors, values, handleChange, isValid, dirty, handleBlur, handleSubmit })
                const {userName, password} = values;
                return (
                <PaperContent
                    title={"Log In"}
                    actions={({ classes }) => {
                        return (
                            <Fragment>
                            <Button
                                size="large"
                                fullWidth
                                variant="contained"
                                color="primary"
                                disabled={!isValid}
                                onClick={() => handleSubmit(values)}
                            >
                            Log In
                            </Button>
                            <div className={classes.social}>
                                <Typography
                                className={classes.description2}
                                variant="subtitle1"
                                align="center"
                                gutterBottom
                                >
                                or Log In with
                                </Typography>
                                    <div className={classes.flexButtons}>
                                <Button
                                    startIcon={<img alt="logo" src={Facebook} />}
                                    fullWidth
                                    size="large"
                                    variant="outlined"
                                    color="primary"
                                >
                                    Facebook
                                </Button>
                                <Button
                                    className={classes.gmail}
                                    startIcon={<img alt="logo" src={Gmail} />}
                                    fullWidth
                                    size="large"
                                    variant="outlined"
                                    color="primary"
                                >
                                    Gmail
                                </Button>
                                </div>
                            </div>
                            </Fragment>
                        )
                    }}
                    footer={({classes})=>(
                        <Typography
                            className={classes.footerLink}
                            align="center"
                            variant="h5"
                            gutterBottom
                        >
                            Don't have an account? <Link to="/signup"> Sign Up</Link>
                        </Typography>
                    )}
                >
                    {({ classes }) => (
                        <Fragment>
                            <TextField
                            className={classes.field}
                            fullWidth
                            name={"userName"}
                            value={userName}
                            label={fields.userName.label}
                            placeholder={fields.userName.placeholder}
                            onBlur={handleBlur}
                            onChange={handleChange}
                            error={errors.userName && touched.userName}
                            helperText={errors.userName && touched.userName ? errors.userName : ""}
                            />
                            
                            <PasswordField
                                classes={classes}
                                name={"password"}
                                value={password}
                                label={fields.password.label}
                                placeholder={fields.password.placeholder}
                                onBlur={handleBlur}
                                onChange={handleChange}
                                error={errors.password && touched.password ? true : false}
                                helperText={
                                errors.password && touched.password ? errors.password : ""
                                }
                            />
                        </Fragment>
                    )}
                </PaperContent>
                )
            }}
            </Formik>
        </CenterPaper>
    );
};
export default {
    title: "Sign Up",
    path: "/logIn",
    Container: () => (
        <LogInProvider>
            <LogIn />
        </LogInProvider>
    )
};

