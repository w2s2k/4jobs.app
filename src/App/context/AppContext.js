// @flow
import React, { createContext, useState } from "react";
import { FirebaseContext } from "../firebase";

const defaultAppContext = {
    auth:null
};

const AppContext = createContext(defaultAppContext);
const AppProvider =  ({children})=>{
    const [state, setState] = useState(defaultAppContext);
    return (
      <FirebaseContext>
        {(context) => {
          console.log({context})
            return (
              <AppContext.Provider
                value={{
                  ...state,
                }}
              >
                {children}
              </AppContext.Provider>
            )
        }}
      </FirebaseContext>
    );
}

export default {
  Provider: AppProvider,
  Consumer: AppContext.Consumer,
  Context: AppContext,
}
