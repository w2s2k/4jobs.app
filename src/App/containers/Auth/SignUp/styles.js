import {
  makeStyles
} from "@material-ui/core/styles";

export default makeStyles((theme) => ({
  root: {
    overflowx: 'hidden'
  },
  paper: {
    position: "relative",
    padding: theme.spacing(4),
    minHeight: theme.spacing(60),
    [theme.breakpoints.down("sm")]: {
      borderRadius: 0,
    },
    overflowx: 'hidden'
  },
  content: {
    paddingBottom: theme.spacing(10),
  },
  actions: {
      position: "absolute",
      padding: theme.spacing(4),
      backgroundColor:"white",
      [theme.breakpoints.down("sm")]: {
        position: "fixed",
      },
      bottom: 0,
      left: 0,
      right: 0,
  },
  social: {
  },
  description: {
    fontStyle: 'normal',
    fontWeight: 'normal',
    lineHeight: '150%',
    fontSize: '20px',
    color: '#919095',
    marginBottom: theme.spacing(3),
  },
   description2: {
     fontStyle: 'normal',
     fontWeight: 'normal',
     lineHeight: '150%',
     fontSize: '18px',
     color: '#919095',
     marginTop: theme.spacing(2),
     marginBottom: theme.spacing(2),
   },
  title: {
    marginTop: theme.spacing(2),
    fontStyle: 'normal',
    fontWeight: 'bold',
    lineHeight: '47px',
    fontSize: '40px'
  },
  label: {
    fontStyle: 'normal',
    fontWeight: 'normal',
    lineHeight: '150%',
    fontSize: '16px',
  },
  links: {
    marginBottom: theme.spacing(3),
  },
  field: {
    width: '100%',
  },
  gmail: {
    marginLeft: theme.spacing(1),
  },
  instructions: {
      flexGrow: 1
    },
  itemIcon: {
    minWidth: 25
  },
  photo: {
      width: theme.spacing(10),
      height: theme.spacing(10),
    },
  avatar: {
    marginTop: theme.spacing(5),
    marginBottom: theme.spacing(5),
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
  }
}));;
