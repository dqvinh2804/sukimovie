"use client";
import Link from "next/link";
import React from "react";

const HeaderLogo: React.FC = () => {
    return (
        <Link href="/" className="inline-block">
            <div 
                className="w-9 h-9 bg-[url('/logo-light.png')] dark:bg-[url('/logo-dark.png')] 
                          bg-contain bg-no-repeat bg-center transition-all duration-200 
                          hover:scale-105"
                aria-label="Company Logo"
                role="img"
            >
                <span className="sr-only">Company Logo</span>
            </div>
        </Link>
    );
};

export default HeaderLogo;