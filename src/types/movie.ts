export interface Movie {
  id: string;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  popularity: number;
  genres: Array<{ id: number; name: string }>;
  overview: string;
}

export interface MoviesListProps {
  movies: Movie[];
  selectedId: string | null;
  onItemPress: (id: string) => void;
  onEndReached: () => void;
}

export interface MovieSearchInputWithSubmitProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing: () => void;
}

export interface LoadingStateProps {
  loading: boolean;
  error: Error | null;
  children: React.ReactNode;
}

export interface MovieItemProps {
  item: Movie;
  selectedId: string | null;
  onPress: () => void;
}
