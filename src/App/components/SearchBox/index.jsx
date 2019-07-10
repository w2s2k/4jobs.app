import React from "react";
import Input from "@material-ui/core/Input";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import CloseIcon from "@material-ui/icons/Close";
import { connectSearchBox } from "react-instantsearch-dom";
import { makeStyles } from "@material-ui/core/styles";
import "./style.css";

import { AppBar } from "../";

const useStyles = makeStyles(theme => ({
  side: {
    flexGrow: 1
  },
  input: {
    [theme.breakpoints.down("sm")]: {
      fontSize: theme.spacing(3)
    },
    [theme.breakpoints.up("md")]: {
      fontSize: theme.spacing(6)
    },
    [theme.breakpoints.up("lg")]: {
      fontSize: theme.spacing(6)
    },
    [theme.breakpoints.up("md")]: {}
  }
}));

const SearchBox = ({
  translations,
  currentRefinement,
  isSearchStalled,
  refine,
  history
}) => {
  const classes = useStyles();
  return (
    <form noValidate action="" role="search" className={classes.root}>
      <AppBar>
        <Toolbar>
          <Input
            disableUnderline={true}
            placeholder={translations.placeholder}
            value={currentRefinement}
            autoComplete="off"
            inputProps={{
              "aria-label": "Search"
            }}
            fullWidth={true}
            autoFocus={true}
            className={classes.input}
            id="input_search"
            onChange={event => refine(event.currentTarget.value)}
          />
          <div className={classes.side} />
          <IconButton
            aria-label="Type a job occupation..."
            aria-controls="menu-appbar"
            aria-haspopup="true"
            color="inherit"
            onClick={() => history.push("/")}
          >
            <CloseIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
    </form>
  );
};

export default connectSearchBox(SearchBox);
