import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/kyc/document-verification/address-proof/addressProof"));

  
function AddressProof() {
    return <Page />;
}

export default AddressProof;