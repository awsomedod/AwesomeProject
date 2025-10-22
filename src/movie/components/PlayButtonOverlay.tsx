import { Text, View } from 'react-native';

export default function PlayButtonOverlay() {
  return (
    <View className="absolute inset-0 justify-center items-center">
      <View className="w-16 h-16 bg-gray-300/50 rounded-full justify-center items-center">
        <Text className="text-white text-2xl ml-1">▶</Text>
      </View>
    </View>
  );
}
