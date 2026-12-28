import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { routePath } from '../../utils/routePath';

interface NavLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  page: string;
  extra?: string;
  onNavigate: (page: string, extra?: string) => void;
}

/** In-app link with a real href, so search engines and "open in new tab" can follow it. */
export const NavLink: React.FC<NavLinkProps> = ({ page, extra, onNavigate, children, ...rest }) => {
  const { language } = useLanguage();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, extra);
  };

  return (
    <a {...rest} href={routePath(language, page, extra)} onClick={handleClick}>
      {children}
    </a>
  );
};
