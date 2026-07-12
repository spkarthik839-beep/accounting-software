/**
 * Authentication Layout
 * For auth pages without sidebar/navbar
 */
import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return <>{children}</>;
};

export { AuthLayout };
export type { AuthLayoutProps };
