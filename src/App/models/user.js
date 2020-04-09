import * as yup from 'yup';

const fields = {
    userName: {
        label: "Email or Phone Number",
        placeholder: "Enter your email or phone number",
        yup: yup
            .string()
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
            .required()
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
            .required()
            .email()
    },
    phone: {
        label: "Phone Number",
        placeholder: "Enter your phone number",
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
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
            "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character"
        )
        .label("Password")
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
        fields,
        validationSchema: yup.object().shape(
            Object.keys(fields)
            .reduce((obj, key) => {
                obj[key] = fields[key]['yup'].label(fields[key]['label']);
                return obj;
            }, {}))
    },
    reducers: {

    },
    effects:{

    },
}