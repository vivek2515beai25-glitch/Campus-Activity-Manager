import React from 'react';

const shapes = {
  ArrowRight: 'M5 12h14 M12 5l7 7-7 7', ArrowUpRight: 'M7 17 17 7M7 7h10v10',
  Bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
  Bookmark: 'M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z',
  CalendarDays: 'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01',
  Check: 'm5 12 4 4L19 6', ChevronDown: 'm6 9 6 6 6-6', Clock3: 'M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  Compass: 'm16.2 7.8-2.8 6.4-6.4 2.8 2.8-6.4zM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  Heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z',
  MapPin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0zM12 10h.01',
  Menu: 'M4 6h16M4 12h16M4 18h16', Plus: 'M12 5v14M5 12h14', Search: 'm21 21-4.3-4.3M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0z',
  SlidersHorizontal: 'M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4',
  Sparkles: 'm12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z',
  Users: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  X: 'M18 6 6 18M6 6l12 12',
};

export function Icon({ name, size = 24, className, fill = 'none' }) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={shapes[name]} /></svg>;
}

export const ArrowRight = (props) => <Icon name="ArrowRight" {...props} />;
export const ArrowUpRight = (props) => <Icon name="ArrowUpRight" {...props} />;
export const Bell = (props) => <Icon name="Bell" {...props} />;
export const Bookmark = (props) => <Icon name="Bookmark" {...props} />;
export const CalendarDays = (props) => <Icon name="CalendarDays" {...props} />;
export const Check = (props) => <Icon name="Check" {...props} />;
export const ChevronDown = (props) => <Icon name="ChevronDown" {...props} />;
export const Clock3 = (props) => <Icon name="Clock3" {...props} />;
export const Compass = (props) => <Icon name="Compass" {...props} />;
export const Heart = (props) => <Icon name="Heart" {...props} />;
export const MapPin = (props) => <Icon name="MapPin" {...props} />;
export const Menu = (props) => <Icon name="Menu" {...props} />;
export const Plus = (props) => <Icon name="Plus" {...props} />;
export const Search = (props) => <Icon name="Search" {...props} />;
export const SlidersHorizontal = (props) => <Icon name="SlidersHorizontal" {...props} />;
export const Sparkles = (props) => <Icon name="Sparkles" {...props} />;
export const Users = (props) => <Icon name="Users" {...props} />;
export const X = (props) => <Icon name="X" {...props} />;
