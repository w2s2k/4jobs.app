import HomeIcon from "@material-ui/icons/Home";
import { connect } from "react-redux";
import SignUp from './SignUp'


import Agreements from "./Agreements";
import Account from "./Account";
import Name from "./Name";
import Password from "./Password";
import Photo from "./Photo";
import VerifyAccount from "./VerifyAccount";
import Success from '../Success';

import * as yup from 'yup';


const  getSteps =(fields)=>{
  return [Agreements, Name, Account, Password, Photo, Success].map(step => {
    return {
      title: step["title"],
      description: step["description"],
      Component: step["Component"],
      fields: step["fields"]
        ? step["fields"].reduce((obj, key) => {
            obj[key] = {
              label: fields[key]["label"],
              placeholder: fields[key]["placeholder"]
            };
            return obj;
          }, {})
        : null,
      validationSchema: step["fields"]
        ? yup.object().shape(
            step["fields"].reduce((obj, key) => {
              obj[key] = fields[key]["yup"].label(fields[key]["label"]);
              return obj;
            }, {})
          )
        : null
    };
  });
}

const mapStateToProps = (state) => ({
  account: state.user.account,
  fields: state.user.fields,
  loading: state.user.loading,
  errors: state.user.errors,
  redirect: state.user.redirect,
  steps: getSteps(state.user.fields)
});

const mapDispatchToProps = dispatch => ({
  registerUser: dispatch.user.register
});

const Container = connect(
  mapStateToProps,
  mapDispatchToProps
)(SignUp);

export default {
  title: "Sign Up",
  path: "signup",
  Icon: HomeIcon,
  Component: Container,
};


