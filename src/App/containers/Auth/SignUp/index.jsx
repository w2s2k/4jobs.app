import HomeIcon from "@material-ui/icons/Home";
import { connect } from "react-redux";
import SignUp from './SignUp'


import Agreements from "./Agreements";
import Account from "./Account";
import Name from "./Name";
import Password from "./Password";
import VerifyAccount from "./VerifyAccount";
import Photo from "./Photo";

const steps = [
  Agreements,
  Name,
  Account,
  Password,
  VerifyAccount,
  Photo,
].map((step) => {
  return {
    title: step["title"],
    description: step["description"],
    fields: step["fields"],
    Component: step["Component"],
  };
});

const mapStateToProps = (state) => ({
  account: state.user.account,
  fields: state.user.fields,
  loadign: state.user.loadign,
  errors: state.user.errors,
  redirect: state.user.redirect,
  validationSchema: state.user.validationSchema,
  steps
});

const mapDispatchToProps = (dispatch) => ({});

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


