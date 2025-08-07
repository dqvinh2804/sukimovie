import { Bell, Search } from 'lucide-react';
import React from 'react';
import ButtonToggleTheme from '../button-toggle-theme';
import HeaderLink from './header-link';
import HeaderLogo from './header-logo';


const Header: React.FC = () => {

    return (
        <div className='h-24 bg-transparent px-20 py-4 fixed top-0 left-0 right-0 z-50'>
            <nav className='rounded-xl w-full h-full bg-transparent backdrop-blur-sm border-2 border-primary border-solid flex items-center justify-between px-8'>
                <div className='flex items-center gap-10'>
                    <HeaderLogo/>
                    <HeaderLink/>
                </div>
                <div className='flex items-center gap-4'>
                    <span>
                        <Search className='w-6 h-6'/>
                    </span>
                    <span>
                        <Bell className='w-6 h-6'/>
                    </span>
                    <ButtonToggleTheme/>
                </div>
            </nav>
        </div>
    );
};

export default Header;