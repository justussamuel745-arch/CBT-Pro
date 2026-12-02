import { memo } from 'react';
import { Menu as BaseMenu } from '@cbtpro/ui';
import { siteUrl } from '@cbtpro/data';
import { authStore } from '@/stores/authStore';
import { MenuInstall } from './MenuInstall';

/* Dashboard sections. Links to public pages point at the public site (www). */
export const getMenuSections = (isActivated) => [
  {
    title: 'Practice',
    links: [
      { icon: 'fa-file-pen', label: 'CBT Simulator', to: '/practice' },
      { icon: 'fa-book-open', label: 'Study Past Questions', to: '/study' },
      { icon: 'fa-layer-group', label: 'Browse Past Questions', to: siteUrl('/jamb-past-questions') },
    ],
  },
  {
    title: 'Study tools',
    links: [{ icon: 'fa-list-check', label: 'JAMB Syllabus 2027', to: '/syllabus' }],
  },
  {
    title: 'My account',
    links: [
      { icon: 'fa-clock-rotate-left', label: 'Test History', to: '/history' },
      { icon: 'fa-bookmark', label: 'Bookmarked Questions', to: '/bookmark' },
    ],
  },
  {
    title: 'Subscription',
    links: [
      {
        icon: isActivated ? 'fa-robot' : 'fa-unlock',
        label: isActivated ? 'Buy AI Credits' : 'Unlock Full Access',
        to: '/payment',
      },
    ],
  },
  {
    title: 'Manage account',
    links: [{ icon: 'fa-gear', label: 'Manage Account', to: '/settings' }],
  },
  {
    title: 'Support',
    links: [
      { icon: 'fa-comment-dots', label: 'Feedback', to: '/feedback' },
      { icon: 'fa-circle-info', label: 'About', to: siteUrl('/about') },
    ],
  },
];

/* Shared drawer + the app-only parts: dashboard sections and the PWA install card. */
export const Menu = memo(function Menu({ menuOpen, setMenuOpen, sections }) {
  const isActivated = authStore((store) => store.isActivated);

  return (
    <BaseMenu
      menuOpen={menuOpen}
      setMenuOpen={setMenuOpen}
      sections={sections ?? getMenuSections(isActivated)}
    >
      <MenuInstall onAutoInstall={() => setMenuOpen(false)} />
    </BaseMenu>
  );
});
