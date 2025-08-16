'use client';

import Link, { LinkProps } from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

interface NavLinkProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
}

export function NavLink({ 
  children, 
  className = '',
  activeClassName = 'text-indigo-600 font-medium',
  ...props 
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === props.href;

  return (
    <Link
      {...props}
      className={`px-4 py-2 text-gray-600 hover:text-indigo-600 transition-colors relative group ${className} ${
        isActive ? activeClassName : ''
      }`}
    >
      {children}
      {isActive && (
        <motion.span
          layoutId="nav-underline"
          className="absolute left-0 top-full block h-0.5 w-full bg-indigo-600"
          initial={false}
          transition={{
            type: 'spring',
            bounce: 0.2,
            duration: 0.6,
          }}
        />
      )}
    </Link>
  );
}

export function MobileNavLink({ 
  children, 
  className = '',
  activeClassName = 'bg-gray-50 text-indigo-600',
  ...props 
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === props.href;

  return (
    <Link
      {...props}
      className={`block px-4 py-2 text-base rounded-md hover:bg-gray-50 hover:text-indigo-600 ${className} ${
        isActive ? activeClassName : 'text-gray-700'
      }`}
    >
      {children}
    </Link>
  );
}
