import React, { Fragment } from "react";
import Button from '@material-ui/core/Button';
import AddAPhotoIcon from '@material-ui/icons/AddAPhoto';
import Avatar from '@material-ui/core/Avatar';


export default {
  title: "Let’s work on your profile photo",
  description: "Please add a good heashot because this will be seen many many people and businesses.",
  Component: ({ valid, handleValid, handleNext, classes }) => {
    return (
      <Fragment>
        <div className={classes.avatar}>
          <Avatar color="primary" className={classes.photo}>
            <AddAPhotoIcon />
          </Avatar>
        </div>
        <div className={classes.actions}>
          <Button
            size="large"
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleNext}
            disabled={!valid}
          >
            Submit Photo
          </Button>
        </div>
      </Fragment>
    );
  },
};

