import React, { useContext} from 'react';

import SignUpProvider from './context';
import { SignUpContext } from './context';

import { CenterPaper } from "../../components/Layouts";
import {  DotsMobileStepper } from '../../components/Stepper'

const SignUp = () =>{
  const { steps,isSignedIn, updateFormData } = useContext(SignUpContext);
  console.log({ steps, isSignedIn, updateFormData });
  const stepsComponents = steps.reduce((list,step)=>{
    list.push(<step.Component fields={step.fields} />);
    return list;
  },[]);
  return (
    <CenterPaper>
      <DotsMobileStepper
        steps={stepsComponents}
        handleUpdate={updateFormData}
      />
    </CenterPaper>
  );
};
export default {
  title: "Sign Up",
  path: "/signup",
  Container:()=>(
    <SignUpProvider>
      <SignUp />
    </SignUpProvider>
  )
};

