import * as yup from 'yup';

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
                    const phoneRegex = /^(?:(?:\+?1\s*(?:[.-]\s*)?)?(?:\(\s*([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9])\s*\)|([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9]))\s*(?:[.-]\s*)?)?([2-9]1[02-9]|[2-9][02-9]1|[2-9][02-9]{2})\s*(?:[.-]\s*)?([0-9]{4})(?:\s*(?:#|x\.?|ext\.?|extension)\s*(\d+))?$/;
                    return emailRegx.test(value) || phoneRegex.test(value)
                }
            )
            .required()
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
    email: {
        label: "Email",
        placeholder: "Enter your email address",
        yup: yup
            .string()
            .email()
            .matches(
                /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                "Please enter a valid email adress"
            )
            .when('phoneNumber', (phoneNumber, schema)=>{
                return phoneNumber ? schema : schema.required();
            })
    },
    phoneNumber: {
        label: "Phone Number",
        placeholder: "Enter your phone number",
        yup: yup
            .string()
            .matches(
                /^(?:(?:\+?1\s*(?:[.-]\s*)?)?(?:\(\s*([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9])\s*\)|([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9]))\s*(?:[.-]\s*)?)?([2-9]1[02-9]|[2-9][02-9]1|[2-9][02-9]{2})\s*(?:[.-]\s*)?([0-9]{4})(?:\s*(?:#|x\.?|ext\.?|extension)\s*(\d+))?$/,
                "Please enter a valid phone number"
            )
            .when('email', (email, schema) => {
                return email ? schema : schema.required();
            })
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
        accounts: [],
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
        }
    },
    effects: (dispatch) => ({
        register(user) {
            
        }
    }),
}