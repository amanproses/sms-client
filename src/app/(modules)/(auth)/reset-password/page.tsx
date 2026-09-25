import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/resetPassword/resetForm"))

  
function ResetPassword(props: any) {
    return <Page {...{ ...props }} />;
}

export default ResetPassword