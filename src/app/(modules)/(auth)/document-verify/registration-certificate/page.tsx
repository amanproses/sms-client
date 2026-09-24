import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/kyc/document-verification/registration-certificate/registrationCertificate"));

  
function DocumentVerify() {
    return <Page />;
}

export default DocumentVerify;