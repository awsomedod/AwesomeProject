import { FlatList } from 'react-native';
import { useCallback } from 'react';
import MovieItem from './MovieItem';
import { MoviesListProps, Movie } from '../types';

export default function MoviesList({
  movies,
  selectedId,
  onItemPress,
  onEndReached,
}: MoviesListProps) {
  const renderItem = useCallback(
    ({ item }: { item: Movie }) => (
      <MovieItem
        item={item}
        selectedId={selectedId}
        onPress={() => onItemPress(item.id)}
      />
    ),
    [selectedId, onItemPress],
  );

  const keyExtractor = useCallback((item: Movie) => String(item.id), []);

  const getItemLayout = useCallback(
    (data: ArrayLike<Movie> | null | undefined, index: number) => ({
      length: 280,
      offset: 280 * index,
      index,
    }),
    [],
  );

  return (
    <FlatList
      data={movies}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      extraData={selectedId}
      showsVerticalScrollIndicator={false}
      className="pb-5"
      onEndReached={onEndReached}
      onEndReachedThreshold={2}
      getItemLayout={getItemLayout}
      removeClippedSubviews={true}
      maxToRenderPerBatch={8}
      updateCellsBatchingPeriod={50}
      initialNumToRender={6}
      windowSize={10}
    />
  );
}
