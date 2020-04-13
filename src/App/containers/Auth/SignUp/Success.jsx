import React from "react";
import Button from "@material-ui/core/Button";
import { connect } from "react-redux";
import { Layouts } from "../../../components";
import { makeStyles } from "@material-ui/core/styles";
import AddAPhotoIcon from "@material-ui/icons/AddAPhoto";
import Avatar from "@material-ui/core/Avatar";
import { Link } from "react-router-dom";


const useStyles = makeStyles(theme => ({
  actions: {
    paddingTop: theme.spacing(2),
    position: "absolute",
    padding: theme.spacing(4),
    backgroundColor: "white",
    [theme.breakpoints.down("sm")]: {
      position: "fixed"
    },
    bottom: 0,
    left: 0,
    right: 0,
    "& .MuiButton-containedSizeLarge": {
      fontSize: "1.2rem"
    }
  },
  avatarIcon: {
    width: theme.spacing(12),
    height: theme.spacing(12),
    "& .MuiSvgIcon-root": {
      width: theme.spacing(7),
      height: theme.spacing(7)
    }
  }
}));


const Success = () => {
  const classes = useStyles();
  
  return (
    <div className={classes.actions}>
      <Link to="/login">
        <Button size="large" fullWidth variant="contained" color="primary">
          Go to Login
        </Button>
      </Link>
    </div>
  );
};
export default {
  title: "Thanks {displayName}",
  description: "Your are now ready to start with us, and enjoy our platform",
  Component: Success
};