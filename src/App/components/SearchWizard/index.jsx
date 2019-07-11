import React from 'react';
import algoliasearch from 'algoliasearch/lite';
import {
  InstantSearch,
  Pagination,
  Configure
} from 'react-instantsearch-dom';
import { makeStyles } from "@material-ui/core/styles";

import { SearchBox, SearchHit } from '../'

const useStyles = makeStyles(theme => ({
  root: {
    padding: theme.spacing(8)
  }
}));

const searchClient = algoliasearch(
  'MNUZEV34A4',
  '6ef975f64926eaf13784caf5a1ae2487'
);

const SearchWizard = ({ translations, history }) => {
  const classes = useStyles();
  return (
    <div className={classes.root} >
      <InstantSearch searchClient={searchClient} indexName="occupations">
        <div className="search-panel">
          <div className="search-panel__results">
          <Configure hitsPerPage={10} />
             <SearchBox history={history} translations={translations} />
              <SearchHit  />
          </div>
        </div>
      </InstantSearch>
    </div>
  )
}



export default SearchWizard;
