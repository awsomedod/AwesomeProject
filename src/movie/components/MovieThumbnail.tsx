import { Image, View } from 'react-native';
import { MovieThumbnailProps } from '../../types';

export default function MovieThumbnail({
  posterPath,
  children,
}: MovieThumbnailProps) {
  return (
    <View className="relative">
      <Image
        source={{
          uri: `https://image.tmdb.org/t/p/w500/${posterPath}`,
        }}
        className="w-full h-60"
        resizeMode="cover"
        fadeDuration={0}
      />
      {children}
    </View>
  );
}
