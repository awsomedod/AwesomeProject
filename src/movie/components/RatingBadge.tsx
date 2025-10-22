import { Text, View } from 'react-native';
import { RatingBadgeProps } from '../../types';

export default function RatingBadge({ voteAverage }: RatingBadgeProps) {
  const formatRating = (rating: number) => {
    const stars = '★'.repeat(Math.floor(rating / 2));
    return `${rating.toFixed(1)}/10 ${stars}`;
  };

  return (
    <View className="absolute bottom-2 right-2 bg-black bg-opacity-80 rounded px-2 py-1">
      <Text className="text-white text-xs font-medium">
        {formatRating(voteAverage)}
      </Text>
    </View>
  );
}
