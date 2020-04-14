import React from "react";
import AvatarEdit from "react-avatar-edit";
import AddAPhotoIcon from "@material-ui/icons/AddAPhoto";
import Avatar from "@material-ui/core/Avatar";
import CircularProgress from '@material-ui/core/CircularProgress';
import {makeStyles} from "@material-ui/core/styles";


const useStyles = makeStyles((theme) => ({
    avatar: {
        marginTop: theme.spacing(2),
        alignItems: "center",
        justifyContent: "center",
        display: "flex",
        '& .MuiAvatar-root': {
            width: theme.spacing(12),
            height: theme.spacing(12),
        },
        '& .MuiAvatar-colorDefault': {
            backgroundColor: 'transparent'
        }
    },
    loadder: {
        color: theme.palette.primary,
        position: 'absolute',
        top: -12,
        left: -12,
        zIndex: 1,
        width: theme.spacing(7),
        height: theme.spacing(7),
    },
    avatarIcon: {
        width: theme.spacing(7),
        height: theme.spacing(7),
    },
    wrapper: {
        margin: theme.spacing(1),
        position: 'relative',
    },
}));


export default ({ updateSrc=(src)=>src, src='' }) => {

    const classes = useStyles();
    const [srcFile, setSrc] = React.useState(src);
    const [isLoading, setSetIsLoading] = React.useState(false);
    
    const onCrop = (src) => {
        console.log("onCrop", { src })
        updateSrc(src);
        setSrc(src);
    }

    const onClose = ()=>{
        setSetIsLoading(false);
        setSrc('');
    }

    const onImageLoad = (image)=>{
        
        setSetIsLoading(false);
    }

    const onBeforeFileLoad = (elem) => {
        setSetIsLoading(true);
    }
    return (
        <div className={classes.avatar}>
            <AvatarEdit
                width={150}
                height={150}
                onCrop={onCrop}
                onClose={onClose}
                onBeforeFileLoad={onBeforeFileLoad}
                onImageLoad={onImageLoad}
                src={srcFile}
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
                        <div className={classes.wrapper}>
                            <AddAPhotoIcon className={classes.avatarIcon} />
                            {isLoading && <CircularProgress size={80} className={classes.loadder} />}
                        </div>
                    </Avatar>
                }
            />
        </div>
    );
}