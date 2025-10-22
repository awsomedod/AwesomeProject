export interface NavItem {
  icon: string;
  label: string;
  isActive?: boolean;
  onPress?: () => void;
}

export interface BottomNavigationBarProps {
  items: NavItem[];
}

export interface BottomNavItemProps {
  icon: string;
  label: string;
  isActive?: boolean;
  onPress?: () => void;
}
