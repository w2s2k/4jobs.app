import React, { Fragment } from "react";
import Button from '@material-ui/core/Button';
import AvatarEdit from "react-avatar-edit";
import AddAPhotoIcon from "@material-ui/icons/AddAPhoto";
import Avatar from "@material-ui/core/Avatar";

export default {
  title: "Let’s work on your profile photo",
  description: "If you want to add a profile photo  try a good facial photo as this will be seen by many people and companies.",
  Component: ({ setFieldValue, values, valid, handleSubmit, classes }) => {
    const [src, setSrc] = React.useState(values.photo);
    console.log({values})

    
    const onCrop = (src)=>{
      console.log("onCrop", {src})
      setFieldValue('photo',src);
      setSrc(src);
    }

    const onBeforeFileLoad = (elem) =>{
      if(elem.target.files[0].size > 71680){
        alert("File is too big!");
        elem.target.value = "";
      };
    }

    console.log({src})
    
    
    return (
      <Fragment>
        <div className={classes.avatar}>
          <AvatarEdit
            width={150}
            height={150}
            onCrop={onCrop}
            onBeforeFileLoad={onBeforeFileLoad}
            src={src}
            borderStyle={{
              display: "flex",
              borderRadius: "50%",
              textAlign: "center",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#bdbdbd"
            }}
            label={
              <Avatar>
                <AddAPhotoIcon className={classes.avatarIcon} />
              </Avatar>
            }
          />
        </div>
        <div className={classes.actions}>
          <Button
            size="large"
            fullWidth
            variant="contained"
            color="primary"
            onClick={() => handleSubmit(values)}
            disabled={valid}
          >
            Finish
          </Button>
        </div>
      </Fragment>
    );
  },
};

