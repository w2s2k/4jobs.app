import React from "react";
import Input from "@material-ui/core/Input";
import { connectSearchBox } from "react-instantsearch-dom";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(theme => ({
  input: {
    width: "100%",
    fontSize: theme.spacing(6)
  },
  form: { padding: theme.spacing(2) }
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
          "aria-label": "Description"
        }}
        className={classes.input}
        onChange={event => refine(event.currentTarget.value)}
      />
      {isSearchStalled ? "My search is stalled" : ""}
    </form>
  );
};

export default connectSearchBox(SearchBox);
