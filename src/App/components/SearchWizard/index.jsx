import React from "react";
import { SearchBox, SearchHit } from "../";
import { InstantSearch } from "react-instantsearch/dom";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(theme => ({
  header: {
    paddingBottom: theme.spacing(8)
  }
}));

export default ({ translations, history }) => {
  const classes = useStyles();
  return (
    <InstantSearch
      indexName="occupations"
      apiKey="6ef975f64926eaf13784caf5a1ae2487"
      appId="MNUZEV34A4"
      className="container-fluid"
    >
      <header className={classes.header}>
        <SearchBox history={history} translations={translations} />
      </header>
      <main>
        <SearchHit />
      </main>
    </InstantSearch>
  );
};
