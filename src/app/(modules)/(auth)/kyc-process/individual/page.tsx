import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/kyc/individual/kycIndividualForm"));

  
function KYCIndividual() {
    return <Page />;
}

export default KYCIndividual