import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/createPassword/createPassword"))

  
function CreatePassword(props: any) {
    return <Page {...{ ...props }} />;
}

export default CreatePassword