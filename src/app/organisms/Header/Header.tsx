'use client';

import { Navigation } from '@/app/organisms/Navigation';
import { ScrollProgress } from '@/components/ScrollProgress';
import { cn } from '@/lib/utils';
import { useNavigationScroll } from '@/app/organisms/Navigation/useNavigationScroll';

function Header() {
  const scrolled = useNavigationScroll();

  return (
    <header className={cn('site-header', scrolled && 'scrolled')}>
      <Navigation />
      <ScrollProgress />
    </header>
  );
}

export default Header;
