import HomeIcon from "@material-ui/icons/Home";
import { connect } from "react-redux";
import SignUp from './SignUp'

const mapStateToProps = (state) => ({
  user: state.user.account,
  fields: state.user.fields,
  loadign: state.user.loadign,
  errors: state.user.errors,
  redirect: state.user.redirect,
  validationSchema: state.user.validationSchema,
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


