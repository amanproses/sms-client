import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/otpScreen/otpScreen"))

  
function Otp(props: any) {
    return <Page {...{ ...props }} />;
}

export default Otp