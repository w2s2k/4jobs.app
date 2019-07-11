import React from "react";
import PropTypes from 'prop-types';
import { makeStyles } from "@material-ui/core/styles";
import {
  connectHits,
  connectHighlight
} from 'react-instantsearch-dom';



const useStyles = makeStyles(theme => ({
  article: {
    padding: theme.spacing(2)
  },
  title: {
    marginBlockEnd:0
  },
  subtitle: {
    marginBlockStart:0,
    marginBlockEnd:0
  },
  description: {
    marginBlockStart:theme.spacing(2),
  },
}));


const Hits = ({ hits }) => {
  
  const classes = useStyles();
  return(
    <ol>
      {hits.map((hit, key) => (
        <article className={classes.article} key={key}>
          <Hit hit={hit}/>
        </article>
      ))}
    </ol>
  );
};

const Hit = ({hit}) => {
  const classes = useStyles();
  return (
    <>
      <h1 className={classes.title}><Highlight  attribute="name" hit={hit} /></h1>
      <h5 className={classes.subtitle}><Highlight attribute="family" hit={hit} /></h5>
      <p className={classes.description}><Highlight attribute="description" hit={hit} /></p>
    </>
  );
}

const Highlight = connectHighlight(({ highlight, attribute, hit }) => {
  const parsedHit = highlight({
    highlightProperty: '_highlightResult',
    attribute,
    hit,
  });

  return (
    <>
      {parsedHit.map(
        (part, index) =>
          part.isHighlighted ? (
            <mark key={index}>{part.value}</mark>
          ) : (
            part.value
          )
      )}
    </>
  );
});



Hit.propTypes = {
  hit: PropTypes.object.isRequired,
};


export default connectHits(Hits);
