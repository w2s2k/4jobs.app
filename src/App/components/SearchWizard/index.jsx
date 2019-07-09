import React from "react";
import { SearchBox } from "../";
import { InstantSearch } from "react-instantsearch/dom";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(theme => ({
  header: {
    margin: theme.spacing(10)
  }
}));

export default () => {
  const classes = useStyles();
  return (
    <InstantSearch
      indexName="dev_jobs"
      apiKey="6ef975f64926eaf13784caf5a1ae2487"
      appId="MNUZEV34A4"
      className="container-fluid"
    >
      <header className={classes.header}>
        <SearchBox translations={{ placeholder: "Type a job occupation..." }} />
      </header>
    </InstantSearch>
  );
};
