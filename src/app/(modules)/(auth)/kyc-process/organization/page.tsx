import dynamic from 'next/dynamic';
import React from 'react'


const Page = dynamic(() => import("@/components/kyc/organization/kycOrganizationForm"));

  
function KYCOrganization() {
    return <Page />;
}

export default KYCOrganization;