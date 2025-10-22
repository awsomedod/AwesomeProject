import { View } from 'react-native';
import { VideoInfoProps } from '../../types';

export default function VideoInfo({ children }: VideoInfoProps) {
  return <View className="flex-row p-3">{children}</View>;
}
