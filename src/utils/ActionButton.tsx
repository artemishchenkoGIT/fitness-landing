import { Link } from 'react-scroll';

import type { SectionId } from '@/types/type';

interface ActionButtonProps {
  children: React.ReactNode;
  to?: SectionId;
  variant: 'link' | 'button';
  className?: string;
}

function ActionButton({ children, to, variant, className }: ActionButtonProps) {
  const baseStyle =
    'animate rounded-md cursor-pointer px-6 py-2 sm:px-10 text-sm sm:text-base whitespace-nowrap';
  const linkStyle =
    className ||
    `${baseStyle} bg-secondary-500 hover:bg-primary-500 hover:text-white`;
  const buttonStyle =
    className ||
    `${baseStyle} bg-secondary-500 hover:bg-primary-500 hover:text-white`;
  return variant === 'link' && to ? (
    <Link to={to} className={linkStyle}>
      {children}
    </Link>
  ) : (
    <button className={buttonStyle}>{children}</button>
  );
}

export default ActionButton;
