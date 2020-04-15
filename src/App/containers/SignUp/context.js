// @flow
import React, { createContext, useState } from "react";
import { FirebaseContext } from "../../firebase";

import steps from './steps';


const defaultSignUpContext = {
    steps,
    verifications: {
        accountExist: false,
        accountverified: false,
    },
    form: {
    },
    pending: false,
    redirect: false,
};

export const SignUpContext = createContext(defaultSignUpContext);

export default ({children})=>{
    const [state, setState] = useState(defaultSignUpContext);
    return (
      <FirebaseContext>
        {({ isSignedIn}) => {
            return (
              <SignUpContext.Provider
                value={{
                  ...state,
                  isSignedIn,
                  updateFormData: data => {
                    console.log({ data });
                    const { form } = state;
                    const updatedFormData = Object.assign(form, data);
                    setState({ ...state, updatedFormData });
                  },
                  createUser: () => {}
                }}
              >
                {children}
              </SignUpContext.Provider>
            )
        }}
      </FirebaseContext>
    );
}



