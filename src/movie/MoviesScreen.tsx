import { View } from 'react-native';
import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchMovies } from '../Services/api';
import useFetch from '../Services/useFetch';
import MovieSearchInputWithSubmit from './MovieSearchInputWithSubmit';
import MoviesList from './MoviesList';
import LoadingState from './LoadingState';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavigationBar from '../components/BottomNavigationBar';
import { Movie } from '../types';

export default function MoviesScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [currentSearchTerm, setCurrentSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [allMovies, setAllMovies] = useState<Movie[]>([]);
  const isLoadingMore = useRef(false);
  const [reRender, setReRender] = useState(false);

  const fetchMoviesFunction = useCallback(() => {
    return fetchMovies({ query: currentSearchTerm, page });
  }, [currentSearchTerm, page]);

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
    refetch: loadMovies,
    reset,
  } = useFetch(fetchMoviesFunction, false);

  const handleSearchSubmit = useCallback(() => {
    // Reset everything for a new search
    reset();
    setAllMovies([]);
    setPage(1);
    if (search !== currentSearchTerm) {
      setCurrentSearchTerm(search);
    } else {
      setReRender(prev => !prev);
    }
    setSelectedId(null);
    isLoadingMore.current = false;
  }, [search, currentSearchTerm, reset]);

  const handleItemPress = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const newMovies = () => {
    if (
      !moviesLoading &&
      !isLoadingMore.current &&
      movies &&
      movies.length > 0
    ) {
      isLoadingMore.current = true;
      setPage(prevPage => prevPage + 1);
    }
  };

  // // Fetch when page changes (pagination)
  useEffect(() => {
    if (page > 1) {
      loadMovies();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  // Fetch when search term changes (new search) or on initial mount
  useEffect(() => {
    loadMovies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSearchTerm, reRender]);

  // Add new movies to the list, avoiding duplicates
  useEffect(() => {
    if (movies && movies.length > 0) {
      setAllMovies(prevMovies => {
        const existingIds = new Set(prevMovies.map((m: Movie) => m.id));
        const newUniqueMovies = movies.filter(
          (m: Movie) => !existingIds.has(m.id),
        );
        return [...prevMovies, ...newUniqueMovies];
      });
      isLoadingMore.current = false;
    }
  }, [movies]);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <MovieSearchInputWithSubmit
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={handleSearchSubmit}
      />
      <View className="flex-1">
        <LoadingState
          loading={moviesLoading && allMovies.length === 0}
          error={moviesError}
        >
          <MoviesList
            movies={allMovies}
            selectedId={selectedId}
            onItemPress={handleItemPress}
            onEndReached={newMovies}
          />
        </LoadingState>
      </View>

      <BottomNavigationBar
        items={[
          { icon: '🏠', label: 'Home', isActive: true },
          { icon: '🔍', label: 'Explore' },
          { icon: '📺', label: 'Shorts' },
          { icon: '📋', label: 'Subscriptions' },
          { icon: '📚', label: 'Library' },
        ]}
      />
    </SafeAreaView>
  );
}
