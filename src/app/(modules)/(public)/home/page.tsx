import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/landing-page"))

  
function LandingPage(props: any) {
    return <Page {...{ ...props }} />;
}

export default LandingPage