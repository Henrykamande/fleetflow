
import type { View } from './types';

interface NavItem {
  name: View;
}

export const NAV_ITEMS: NavItem[] = [
  { name: 'Dashboard' },
  { name: 'Vehicles' },
  { name: 'Trips' },
  { name: 'Expenses' },
  { name: 'Services' },
  { name: 'Subscription' },
  { name: 'Users' },
];
