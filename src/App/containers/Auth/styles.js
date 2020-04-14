import {
  makeStyles
} from "@material-ui/core/styles";

export default makeStyles((theme) => ({
  root: {
  },
  paper: {
    position: "relative",
    padding: theme.spacing(4),
    minHeight: theme.spacing(60),
    maxWidth: "555px",
    minWidth: "400px",
    [theme.breakpoints.down("sm")]: {
      borderRadius: 0,
      padding: theme.spacing(2.5),
        paddingTop: "14px",
        minWidth: "100%",
    }
  },
  formControl:{
    margin: theme.spacing(1.8)+"px !important",
    marginLeft:"0 !important",
  },
  content: {
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(5),
      '& .MuiTextField-root': {
        margin: theme.spacing(1),
        marginLeft: 0,
      },
      '& .MuiFormLabel-root': {
        fontSize: '1rem'
      },
    [theme.breakpoints.down("sm")]: {
      paddingBottom: theme.spacing(10),
        '& .MuiTextField-root': {
          margin: theme.spacing(1.8),
          marginLeft: 0,
        },
        '& .MuiFormLabel-root': {
          fontSize: '1.3rem'
        },
    },
    flexWrap: 'wrap',
  },
  actions: {
    paddingTop: theme.spacing(2),
    position: "absolute",
    padding: theme.spacing(4),
    backgroundColor: "white",
    [theme.breakpoints.down("sm")]: {
      position: "fixed",
    },
    bottom: 0,
    left: 0,
    right: 0,
    '& .MuiButton-containedSizeLarge': {
      fontSize: '1.2rem'
    },
  },
  social: {},
  description: {
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: "140%",
    fontSize: "18px",
    marginBottom: theme.spacing(1),
  },
  description2: {
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: "150%",
    fontSize: "18px",
    color: "#919095",
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },
  title: {
    marginTop: "14px",
    fontStyle: "normal",
    fontWeight: "bold",
    lineHeight: "47px",
  },
  agree: {
    fontStyle: "normal",
    fontWeight: "normal",
  },
  links: {
    marginBottom: theme.spacing(2),
    fontSize: "18px",
    padding:0,
    '& li': {
      paddingTop: 10,
      fontSize: "18px",
       fontStyle: "normal",
         fontWeight: "normal",
    }
  },
  backArrow:{
    fontSize:25,
    color:"black"
  },
  gmail: {
    marginLeft: theme.spacing(1),
  },
  instructions: {
    flexGrow: 1,
    '& .MuiListItem-root':{
      paddingBottom: 0,
      paddingTop: 5,
    }
  },
  avatar: {
    marginTop: theme.spacing(2),
    alignItems: "center",
    justifyContent: "center",
    display: "flex",
    '& .MuiAvatar-root':{
       width: theme.spacing(12),
        height: theme.spacing(12),
    },
    '& .MuiAvatar-colorDefault': {
      backgroundColor: 'transparent'
    }
  },
  avatarIcon: {
    width: theme.spacing(7),
    height: theme.spacing(7),
  },
  avatarWrapper:{
    '& .MuiAvatar-root': {
      width: theme.spacing(12),
      height: theme.spacing(12),
    },
  },
  field:{
    fontSize:200
  }
}));
