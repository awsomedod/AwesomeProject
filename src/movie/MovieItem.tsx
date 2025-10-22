import { TouchableOpacity, View, Text } from 'react-native';
import { memo } from 'react';
import {
  MovieThumbnail,
  PlayButtonOverlay,
  RatingBadge,
  VideoInfo,
  VideoDetails,
  MoreOptionsButton,
} from './components';
import { MovieItemProps } from '../types';

const MovieItem = memo(
  ({ item, selectedId, onPress }: MovieItemProps) => {
    return (
      <TouchableOpacity
        onPress={onPress}
        className="bg-black mb-3"
        activeOpacity={0.8}
      >
        <MovieThumbnail posterPath={item.poster_path}>
          <PlayButtonOverlay />
          <RatingBadge voteAverage={item.vote_average} />
        </MovieThumbnail>

        <VideoInfo>
          <VideoDetails
            title={item.title}
            popularity={item.popularity}
            releaseDate={item.release_date}
            overview={item.overview}
          />
          <MoreOptionsButton />
        </VideoInfo>
        {selectedId === item.id && (
          <View className="bg-blue-500">
            <Text>Selected</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  },
  (prevProps, nextProps) => {
    // Only re-render if the item data or selection state changes
    return (
      prevProps.item.id === nextProps.item.id &&
      prevProps.item.title === nextProps.item.title &&
      prevProps.item.poster_path === nextProps.item.poster_path &&
      prevProps.item.vote_average === nextProps.item.vote_average &&
      prevProps.item.popularity === nextProps.item.popularity &&
      prevProps.item.release_date === nextProps.item.release_date &&
      prevProps.item.overview === nextProps.item.overview &&
      prevProps.selectedId === nextProps.selectedId
    );
  },
);

export default MovieItem;
