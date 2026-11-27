import { Link } from 'react-scroll';

import type { SectionId } from '@/types/type';

interface CustomLinkProps {
  section: SectionId;
  children: React.ReactNode;
  onClick: (sectionId: SectionId) => void;
  activeSection: SectionId | null;
}

function CustomLink({
  section,
  children,
  onClick,
  activeSection,
}: CustomLinkProps) {
  const isActive = activeSection === section;
  return (
    <Link
      to={section}
      onClick={() => onClick(section)}
      className={`animate hover:text-primary-300 cursor-pointer capitalize ${isActive ? 'text-primary-500' : ''}`}
    >
      {children}
    </Link>
  );
}

export default CustomLink;
