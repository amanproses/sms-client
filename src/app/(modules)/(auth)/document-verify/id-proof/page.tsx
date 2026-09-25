import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/kyc/document-verification/id-proof/idProof"));

  
function IDProof() {
    return <Page />;
}

export default IDProof;