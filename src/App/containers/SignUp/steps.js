import SingInAccountForm from '../../forms/Auth/SingInAccountForm'
import NameForm from '../../forms/Auth/NameForm'
import PasswordForm from '../../forms/Auth/PasswordForm'
import PhotoForm from '../../forms/Auth/PhotoForm'
import AgreementsForm from '../../forms/Auth/AgreementsForm'
import { userModel } from '../../models'

import * as yup from 'yup';

const {
  userName,
  firstName,
  middleName,
  lastName,
  password,
  photo
} = userModel

export default [
  {
    Component: SingInAccountForm,
      fields: {
        userName,
      }
  },{
    Component: NameForm,
      fields: {
        firstName,
        middleName,
        lastName
      }
  },{
    Component: PasswordForm,
    fields: {
      password,
    }
  }, {
    Component: PhotoForm,
      fields: {
        photo,
      }
  },{
    Component: AgreementsForm,
      fields: {
        agreement: {
          label: "Agree Terms & Policy",
          placeholder: "I agree to 4Jobs’s Terms of Use, Privacy Policy, and Acceptable Use Policy.",
          yup: yup
            .boolean()
            .required()
        },
      }
  },
];