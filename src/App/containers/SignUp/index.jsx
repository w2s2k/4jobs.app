import React, { useContext} from 'react';

import SignUpProvider from './Context';
import { SignUpContext } from './Context';

import { CenterPaper } from "../../components/Layouts";
import {  DotsMobileStepper } from '../../components/Stepper'

const SignUp = () =>{
  const { steps, updateFormData,form } = useContext(SignUpContext);

  const stepsComponents = steps.reduce((list,step)=>{
    list.push(<step.Component fields={step.fields} />);
    return list;
  },[]);
  console.log({ steps, form })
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

