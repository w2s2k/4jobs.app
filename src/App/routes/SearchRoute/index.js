import React from "react";
import SearchIcon from "@material-ui/icons/Search";

const Search = {
  title: "Search",
  path: "/search",
  exact: false,
  Icon: SearchIcon,
  Component: () => <h1>SEARCH PAGE</h1>,
  isNav: false,
  showAction: true
};

export default Search;
