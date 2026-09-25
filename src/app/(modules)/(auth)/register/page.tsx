import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/register/registerForm"))

  
function Register(props: any) {
    return <Page {...{ ...props }} />;
}

export default Register