import React, { useEffect } from "react";
import "./App.css";
import CONTAINERS from "./containers";
import { AppShell } from "./components";
import theme from "./theme";

import logo from "./assets/img/logo.svg";
import { connect } from 'react-redux';
function App({ user,onAuthStateChanged}) {
  return (
    <AppShell containers={CONTAINERS} theme={theme} logo={logo} user={user} />
  );
}


const mapStateToProps = state => ({
  user: state.user.user,
});


const mapDispatchToProps = dispatch => ({
  onAuthStateChanged: dispatch.user.onAuthStateChanged
});

const Container = connect(
  mapStateToProps,
  mapDispatchToProps
)(App);

export default Container;
