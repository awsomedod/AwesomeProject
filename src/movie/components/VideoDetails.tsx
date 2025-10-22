import { Text, View } from 'react-native';
import { VideoDetailsProps } from '../../types';

export default function VideoDetails({
  title,
  popularity,
  releaseDate,
  overview,
}: VideoDetailsProps) {
  return (
    <View className="flex-1">
      <Text
        className="text-white text-sm font-medium leading-5 mb-1"
        numberOfLines={2}
      >
        {title}
      </Text>
      <Text className="text-white text-sm font-medium leading-5 mb-1">
        Popularity: {popularity.toFixed(0)} • {releaseDate}
      </Text>
      <Text className="text-gray-400 text-xs mb-2" numberOfLines={1}>
        {overview}
      </Text>
    </View>
  );
}
