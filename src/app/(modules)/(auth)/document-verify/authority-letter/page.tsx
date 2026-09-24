import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/kyc/document-verification/authority-letter/authorityLetter"));

  
function AuthorityLetter() {
    return <Page />;
}

export default AuthorityLetter;