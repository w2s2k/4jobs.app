// @flow
import React, { createContext, useState } from "react";
import * as yup from 'yup';

import { userModel } from '../../models'

const { userName,password } = userModel;

password.yup = yup
    .string()
    .required()
const defaultLogInContext = {
    form: {
    },
    fields: { 
        userName,
        password 
    },
    pending: false,
    redirect: false,
};

export const LogInContext = createContext(defaultLogInContext);

export default ({children})=>{
    const [state, setState] = useState(defaultLogInContext);
    return (
        <LogInContext.Provider value={{
            ...state,
            updateFormData: (data) => {
                console.log({data})
                const { form } = state;
                const updatedFormData = Object.assign(form, data);
                setState({ ...state, updatedFormData});
            }
        }}>
            {children}
        </LogInContext.Provider>
    );
}

