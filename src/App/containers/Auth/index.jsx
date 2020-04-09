import React, { Component } from "react";
import HomeIcon from "@material-ui/icons/Home";
import SearchIcon from "@material-ui/icons/Search";
import Auth from "./Auth";
import { connect } from "react-redux";
import SignUp from "./SignUp";

class Content extends Component {

  componentDidMount = () => {
  };

  render(){
    console.log({ user: this.props.user });
    return <Auth />;
  };
}

const mapStateToProps = (state) => ({
  user: state.user.account,
  errors: state.user.errors,
  redirect: state.user.redirect,
});

const mapDispatchToProps = (dispatch) => ({
});


export default {
  title: "Auth",
  path: "/",
  exact: true,
  subPath: [SignUp],
  Icon: HomeIcon,
  Component: connect(
    mapStateToProps,
    mapDispatchToProps
  )(Content),
  isNav: false,
  showAction: false,
  actions: [
    {
      title: "Open Search",
      Icon: SearchIcon,
      handler: (history) => history.push("/discover"),
    },
  ],
};
