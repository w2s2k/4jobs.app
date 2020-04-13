import * as yup from 'yup';
import { firebase } from '../Firebase'

const fields = {
    userName: {
        label: "Email or Phone Number",
        placeholder: "Enter your email or phone number",
        yup: yup
            .string()
            .test(
                'email-phone',
                "Please enter a valid email or phone number",
                (value) =>{
                    const emailRegx = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
                    const phoneRegex = /^\+(238)?[1-9]\d{9}$/;
                    return emailRegx.test(value) || phoneRegex.test(value)
                }
            )
            .required("You must send a valid email address or phone number")
    },
    firstName:{
        label: "First Name",
        placeholder: "Enter your first name",
        yup: yup
        .string()
        .required()
    },
    middleName: {
        label: "Middle Name",
        placeholder: "Enter your middle name",
        yup: yup
            .string()
    },
    lastName: {
        label: "Last Name",
        placeholder: "Enter your last name",
        yup: yup
            .string()
            .required()
    },
    password: {
        label: "Password",
        placeholder: "Enter a strong password",
        yup: yup
        .string()
        .required()
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/,
            "Must Contain 8 Characters, One Uppercase, One Lowercase, and One Number"
        )
    },
    photo: {
        label: "Photo",
        placeholder: "Upload a profile photo",
        yup: yup
            .string()
    }
};

export default {
    state: {
        user:{},
        account: Object.keys(fields)
            .reduce((obj,key) => {
                obj[key] = '';
                return obj;
            }, {}),
        loading: false,
        errors: {},
        redirect: false,
        fields
    },
    reducers: {
        pendding: (state) => {
            return {
                ...state,
                loading: true
            };
        },
        registerUser: (state, payload) => {
            return {
                ...state,
                account: payload,
                errors: {},
                loading: false,
                redirect: true
            };
        },
        rejected: (state, payload) => {
            // convert feathers error formatting to match client-side error formatting
            return {
                ...state,
                errors: payload,
                loading: false
            };
        },
        setAuthUser: (state, payload) => {
            return {
                ...state,
                user: payload,
                account: {},
                errors: {},
                loading: false,
                redirect: true
            };
        },
    },
    effects:  (dispatch) => ({
        async register(data) {
            dispatch.user.pendding();
            return await firebase.registerUser(data)
             .then(res => {
                 console.log({res})
                 dispatch.user.registerUser(res.data);
            })
            .catch(err => {
                console.log({err: err.details})
               dispatch.user.rejected(err.details);
               return {
                   ...err.details
               }
            });
        },
        async login(data) {
            //dispatch.user.pendding();
            return await firebase.signInWithEmailAndPassword(data)
             .then(res => {
                 console.log("signInWithEmailAndPassword",{res})
            })
            .catch(err => {
                console.log("signInWithEmailAndPassword",{err: err});
                dispatch.user.rejected({
                    userName: err.message
                });
            });
        },
        onAuthStateChanged(){
            firebase.onAuthStateChanged(dispatch.user.setAuthUser)
        }
    }),
}