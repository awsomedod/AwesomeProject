import { ActivityIndicator, Text } from 'react-native';
import { LoadingStateProps } from '../types';

export default function LoadingState({
  loading,
  error,
  children,
}: LoadingStateProps) {
  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color="#0000ff"
        className="mt-10 self-center"
      />
    );
  }

  if (error) {
    return <Text>Error: {error?.message}</Text>;
  }

  return <>{children}</>;
}
