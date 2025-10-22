import { Text, TouchableOpacity } from 'react-native';
import { MoreOptionsButtonProps } from '../../types';

export default function MoreOptionsButton({ onPress }: MoreOptionsButtonProps) {
  return (
    <TouchableOpacity className="ml-2 p-1" onPress={onPress}>
      <Text className="text-white text-lg">⋮</Text>
    </TouchableOpacity>
  );
}
