import { TextInput, View, TouchableOpacity, Text } from 'react-native';
import { MovieSearchInputWithSubmitProps } from '../types';

export default function MovieSearchInputWithSubmit({
  value,
  onChangeText,
  onSubmitEditing,
}: MovieSearchInputWithSubmitProps) {
  return (
    <View className="bg-black px-4 py-3 flex-row items-center">
      <View className="flex-1 flex-row items-center bg-gray-800 rounded-full px-4 py-2">
        <TextInput
          placeholder="Search"
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor="#9CA3AF"
          onSubmitEditing={onSubmitEditing}
          className="flex-1 text-white text-base"
        />
        <TouchableOpacity onPress={onSubmitEditing} className="ml-2">
          <Text className="text-white text-lg">🔍</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
