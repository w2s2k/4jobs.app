import React from 'react';
import algoliasearch from 'algoliasearch/lite';
import {
  InstantSearch,
} from 'react-instantsearch-dom';

import { SearchBox, SearchHit } from '../'

const searchClient = algoliasearch(
  'MNUZEV34A4',
  '6ef975f64926eaf13784caf5a1ae2487'
);

const SearchWizard = ({ translations, history }) => {
  return (
    <InstantSearch searchClient={searchClient} indexName="occupations">
    <SearchBox history={history} translations={translations} />
          <SearchHit  />
  </InstantSearch>
  )
}



export default SearchWizard;
