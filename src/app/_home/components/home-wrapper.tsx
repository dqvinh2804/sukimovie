import { Badge } from '@/components/ui/badge';
import clsx from 'clsx';
import React from 'react';

interface HomeWrapperProps {
  children: React.ReactNode;
  className?: string;
  title: string;
}

const HomeWrapper: React.FC<HomeWrapperProps> = ({ children, className,title }) => {
  return (
    <div className={clsx(className,'border rounded-lg p-10 relative')}>
        <Badge className='absolute -top-5 left-10 px-2 py-1 text-base font-semibold'>{title}</Badge>
        {
            children
        }
    </div>
  );
};

export default HomeWrapper;