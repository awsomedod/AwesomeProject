import { View } from 'react-native';
import BottomNavItem from './BottomNavItem';
import { BottomNavigationBarProps } from '../types';

export default function BottomNavigationBar({
  items,
}: BottomNavigationBarProps) {
  return (
    <View className="bg-black border-t border-gray-800 flex-row justify-around py-2">
      {items.map((item, index) => (
        <BottomNavItem
          key={index}
          icon={item.icon}
          label={item.label}
          isActive={item.isActive}
          onPress={item.onPress}
        />
      ))}
    </View>
  );
}
