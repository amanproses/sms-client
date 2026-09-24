"use client"

import React from 'react'

function Logo({ link, className }: any) {
    return (
        <div>
            <img
                src={link}
                width={150}
                height={30}
                alt="Logo"
                className={`text-center mx-auto ${className}`}
            />
        </div>
    )
}

export default Logo