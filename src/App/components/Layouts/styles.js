import {
    makeStyles
} from "@material-ui/core/styles";

export default makeStyles((theme) => ({
    paper: {
        padding: theme.spacing(6),
        [theme.breakpoints.down("sm")]: {
            borderRadius: 0,
            padding: theme.spacing(3),
        }
    },
    header:{
        paddingTop: theme.spacing(0),
    },
    content: {
        paddingTop: theme.spacing(1),
        '& .MuiTextField-root': {
            margin: theme.spacing(1),
            marginLeft: 0,
        },
        '& .MuiFormLabel-root': {
            fontSize: '1rem'
        },
        [theme.breakpoints.down("sm")]: {
            '& .MuiTextField-root': {
                margin: theme.spacing(1.8),
                marginLeft: 0,
            },
            '& .MuiFormLabel-root': {
                fontSize: '1.3rem'
            },
        },
    },
    actions: {
        paddingTop: theme.spacing(4),
    },
    footer: {
        textAlign:'center',
        paddingTop: theme.spacing(4),
        [theme.breakpoints.down("sm")]: {
            borderRadius: 0,
        },
    },
    title: {
        [theme.breakpoints.down("sm")]: {
            marginTop: theme.spacing(1),
        },
        fontStyle: "normal",
        fontWeight: "bold",
        lineHeight: "47px",
    },
    description: {
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: "140%",
        fontSize: theme.spacing(2),
        marginBottom: theme.spacing(1),
    },
    description2: {
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: "150%",
        fontSize: theme.spacing(2),
        color: "#919095",
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    footerLink: {
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: "150%",
        fontSize: theme.spacing(2),
        color: "#919095",
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
        '& a':{
            marginLeft: '5px',
        }
    },
    flexButtons: {
        display:"flex",
        '& button:nth-of-type(2)': {
            marginLeft: theme.spacing(3),
        }
    },
}));;
