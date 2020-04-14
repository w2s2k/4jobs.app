import HomeIcon from "@material-ui/icons/Home";
import React, { Fragment } from "react";

import IconButton from "@material-ui/core/IconButton";
import ArrowBack from "@material-ui/icons/ArrowBack";
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Facebook from '../../assets/img/facebook.svg';
import Gmail from '../../assets/img/gmail.svg';

import { Link as L } from "react-router-dom";

import { connect } from "react-redux";
import { Layouts, PasswordField } from "../../components";
import useStyles from "./styles";

import { Formik } from "formik";
import * as yup from 'yup';
import { Typography } from "@material-ui/core";

const SignIn = ({ account, fields, loginUser, errors }) => {
  console.log("SignIn", { errors, loginUser})
    const classes = useStyles();
    const stateErrors = errors;
    const validationSchema = yup.object().shape({
      userName: fields['userName']["yup"].label(fields['userName']["label"]),
      password: yup
        .string()
        .required()
        .label("Password"),
    })
    return (
      <Layouts.CenterPaper
        title={"Log In"}
        header={()=>{
          return (
            <L to="/">
              <IconButton edge="start" size="small">
                <ArrowBack className={classes.backArrow} />
              </IconButton>
            </L>
          );
        }}
      >
        <Formik
          initialValues={{
            userName: '',
            password: '',
          }}
          validationSchema={validationSchema}
          onSubmit={async(values)=>{
            console.log("onSubmit",{values})
            const result = await loginUser(values);
            console.log({ result})
          }}
        >
          {({touched, errors, values, handleChange, isValid, dirty, handleBlur, handleSubmit }) => {
            errors = { ...errors, ...stateErrors };
            const { userName, password} = values;
            return (
              <form onSubmit={handleSubmit}>
                <div className={classes.content}>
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
                </div>
                <div className={classes.actions}>
                  <Button
                    size="large"
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="primary"
                    
                    disabled={!(isValid)}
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
                      <div style={{ display: "flex" }}>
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
                </div>
              </form>
            );
          }}
        </Formik>
      </Layouts.CenterPaper>
    );
};


const mapStateToProps = state => ({
  account: state.user.account,
  fields: state.user.fields,
  loading: state.user.loading,
  errors: state.user.errors,
  redirect: state.user.redirect,
});

const mapDispatchToProps = dispatch => ({
  loginUser: dispatch.user.login
});

const Container = connect(
  mapStateToProps,
  mapDispatchToProps
)(SignIn);

export default {
  title: "Log In",
  path: "login",
  Icon: HomeIcon,
  Component: Container
};
