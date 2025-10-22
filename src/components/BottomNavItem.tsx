import { TouchableOpacity, Text } from 'react-native';
import { BottomNavItemProps } from '../types';

export default function BottomNavItem({
  icon,
  label,
  isActive = false,
  onPress,
}: BottomNavItemProps) {
  return (
    <TouchableOpacity className="items-center py-2" onPress={onPress}>
      <Text className="text-2xl">{icon}</Text>
      <Text
        className={`text-xs mt-1 ${isActive ? 'text-white' : 'text-gray-400'}`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
