import { useEffect, useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';

import Logo from '@/assets/Logo.png';
import useMediaQuery from '@/hooks/useMediaQuery';
import { navLinks } from '@/types/type';
import ActionButton from '@/utils/ActionButton';

import CustomLink from './CustomLink';

import type { SectionId } from '@/types/type';

const NavBar = () => {
  const [activeSection, setActiveSection] = useState<SectionId | null>(
    navLinks[0]?.id || null
  );

  const [isTopPage, setIsTopPage] = useState<boolean>(true);
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);

  const isAboveMediaScreen = useMediaQuery('(min-width: 1120px)');
  const navbarBg = isTopPage
    ? ''
    : 'bg-primary-100/40 backdrop-blur-md shadow-md';

  useEffect(() => {
    const handleScroll = () => {
      setIsTopPage(window.scrollY === 0);

      navLinks.forEach(({ id }) => {
        const element = document.getElementById(id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          if (
            window.scrollY >= offsetTop - 100 &&
            window.scrollY < offsetBottom - 100
          ) {
            setActiveSection(id);
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSetActive = (sectionId: SectionId) => {
    setActiveSection(sectionId);
  };

  return (
    <nav className="relative h-22">
      <div
        className={`${navbarBg} ${isTopPage ? 'py-6' : 'py-4'} animate fixed top-0 z-30 h-22 w-full`}
      >
        <div className="mx-auto w-5/6 h-full flex-between items-center">
          <div className="flex-between gap-20 w-full">
            <img src={Logo} alt="Logo" />
            {isAboveMediaScreen ? (
              <div className="flex-between w-full">
                <div className="flex-between gap-8 text-sm">
                  {navLinks.map(link => (
                    <CustomLink
                      key={link.id}
                      onClick={() => handleSetActive(link.id)}
                      section={link.id}
                      activeSection={activeSection}
                    >
                      {link.label}
                    </CustomLink>
                  ))}
                </div>
                <div className="flex-between gap-8">
                  <button className="rounded-md bg-primary-500 px-10 py-2 cursor-pointer hover:bg-secondary-500 hover:text-white animate">
                    Sing in
                  </button>
                  <ActionButton variant="link" to="contactus">
                    Become a Member
                  </ActionButton>
                </div>
              </div>
            ) : (
              <>
                <button
                  className="rounded-full bg-secondary-500 p-2 animate"
                  onClick={() => {
                    setIsMenuToggled(prev => !prev);
                    document.body.style.overflow = 'hidden';
                  }}
                >
                  <Bars3Icon className="h-6 w-6 text-white animate" />
                </button>
                {!isAboveMediaScreen && isMenuToggled && (
                  <div className="fixed top-0 h-screen right-0 z-40 w-75 bg-primary-100 drop-shadow-xl animate">
                    <div className="flex justify-end p-6">
                      <button
                        onClick={() => {
                          setIsMenuToggled(prev => !prev);
                          document.body.style.overflow = 'auto';
                        }}
                      >
                        <XMarkIcon className="h-7 w-7 text-gray-600 animate" />
                      </button>
                    </div>
                    <div className="ml-[20%] flex flex-col gap-10 text-xl">
                      {navLinks.map(({ id, label }) => (
                        <CustomLink
                          key={id}
                          section={id}
                          onClick={sectionId => {
                            setActiveSection(sectionId);
                            setIsMenuToggled(false);
                          }}
                          activeSection={activeSection}
                        >
                          {label}
                        </CustomLink>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
