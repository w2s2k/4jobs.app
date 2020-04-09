import * as yup from 'yup';

export default {
    state: {
        users: [],
        user: {},
        loading: false,
        errors: {},
        redirect: false
    },
    reducers: {

    },
    effects:{

    },
    schema: yup.object().shape({
        firstName: yup
            .string()
            .required()
            .label("First Name"),
        middleName: yup
            .string()
            .required()
            .label("Middle Name"),
        lastName: yup
            .string()
            .required()
            .label("Last Name"),
        email: yup
            .string()
            .required()
            .email()
            .label("Email"),
        phone: yup
            .string()
            .required()
            .label("Phone"),
        password: yup
            .string()
            .required()
            .matches(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
                "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character"
                )
            .label("Password"),
        photo: yup
            .string()
            .label("Photo")
    })
}