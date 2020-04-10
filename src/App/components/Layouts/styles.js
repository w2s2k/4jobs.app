import {
    makeStyles
} from "@material-ui/core/styles";

export default makeStyles((theme) => ({
    root: {},
    paper: {
        position: "relative",
        padding: theme.spacing(4),
        paddingTop: theme.spacing(2),
        minHeight: theme.spacing(60),
        maxWidth: "555px",
        [theme.breakpoints.down("sm")]: {
            borderRadius: 0,
            padding: theme.spacing(2.5),
            paddingTop: "14px",
        }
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
        display: 'flex',
        flexWrap: 'wrap',
    },
    social: {},
    description: {
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: "140%",
        fontSize: "18px",
        marginBottom: theme.spacing(1),
    },
    title: {
        marginTop: "14px",
        fontStyle: "normal",
        fontWeight: "bold",
        lineHeight: "47px",
    },
}));;
