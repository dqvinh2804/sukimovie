'use client';
import { HEADER_LINKS } from '@/app/constants';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';


const HeaderLink: React.FC = () => {
    const pathname = usePathname()
    return (
        <div className='space-x-4'>
            {
                HEADER_LINKS.map(link =>
                    <Link className={`border-solid border-b-2 text-lg transition-colors duration-200 ease-linear ${pathname === link.href ? 'border-primary font-bold' : 'border-transparent hover:border-primary'}`} href={link.href} key={link.href}>
                        {link.label}
                    </Link>)
            }
        </div>
    );
};

export default HeaderLink;