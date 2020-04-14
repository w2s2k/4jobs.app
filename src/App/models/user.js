import * as yup from 'yup';


export default {
    userName: {
        label: "Email or Phone Number",
        placeholder: "Enter your email or phone number",
        yup: yup
            .string()
            .test(
                'email-phone',
                "Please enter a valid email or phone number",
                (value) => {
                    const emailRegx = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
                    const phoneRegex = /^[1-9]\d{6}$/;
                    return emailRegx.test(value) || phoneRegex.test(value)
                }
            )
            .required("You must send a valid email address or phone number")
    },
    firstName: {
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
}