'use client'
import { Droplet, Flame } from "lucide-react";
import { useTheme } from 'next-themes';
import React from 'react';

interface ButtonToggleThemeProps {
    className?: string;
}

const ButtonToggleTheme: React.FC<ButtonToggleThemeProps> = ({ className }) => {
    const { setTheme } = useTheme()

    const handleToggleTheme = () => {
        // Trực tiếp toggle mà không cần check theme hiện tại
        setTheme(() => {
            const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
            return currentTheme === 'dark' ? 'light' : 'dark'
        });
    }

    return (
        <span className="relative inline-block w-6 h-6">
            {/* Icon sẽ được CSS tự động ẩn/hiện dựa trên class dark/light */}
            <Droplet 
                className={`absolute inset-0 w-6 h-6 cursor-pointer text-primary transition-all duration-200 hover:scale-110 
                    dark:opacity-100 dark:scale-100 opacity-0 scale-75 ${className}`} 
                onClick={handleToggleTheme} 
            />
            <Flame 
                className={`absolute inset-0 w-6 h-6 cursor-pointer text-primary transition-all duration-200 hover:scale-110 
                    dark:opacity-0 dark:scale-75 opacity-100 scale-100 ${className}`} 
                onClick={handleToggleTheme} 
            />
        </span>
    );
};

export default ButtonToggleTheme;