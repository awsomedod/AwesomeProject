export interface MoreOptionsButtonProps {
  onPress?: () => void;
}

export interface VideoDetailsProps {
  title: string;
  popularity: number;
  releaseDate: string;
  overview: string;
}

export interface VideoInfoProps {
  children: React.ReactNode;
}

export interface RatingBadgeProps {
  voteAverage: number;
}

export interface MovieThumbnailProps {
  posterPath: string;
  children?: React.ReactNode;
}
