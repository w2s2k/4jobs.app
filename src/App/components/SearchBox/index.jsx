import React from "react";
import Input from "@material-ui/core/Input";
import { connectSearchBox } from "react-instantsearch-dom";
import { makeStyles } from "@material-ui/core/styles";
import "./style.css";

const useStyles = makeStyles(theme => ({
  input: {
    fontSize: theme.spacing(6)
  }
}));

const SearchBox = ({
  translations,
  currentRefinement,
  isSearchStalled,
  refine
}) => {
  const classes = useStyles();
  return (
    <form noValidate action="" role="search" className={classes.form}>
      <Input
        disableUnderline={true}
        placeholder={translations.placeholder}
        type="search"
        value={currentRefinement}
        inputProps={{
          "aria-label": "Search"
        }}
        fullWidth={true}
        autoFocus={true}
        className={classes.input}
        id="input_search"
        onChange={event => refine(event.currentTarget.value)}
      />
    </form>
  );
};

export default connectSearchBox(SearchBox);
