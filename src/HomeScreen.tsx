import React, { useContext } from 'react';
import { View, Text, Button, Switch } from 'react-native';
import { GlobaStateContext } from './AppNavigator';

export default function HomeScreen({ navigation }: any) {
  const { movie, setMovie } = useContext(GlobaStateContext) as {
    movie: string;
    setMovie: (movie: string) => void;
  };

  const changeMovie = () => {
    if (movie === 'spider-man') {
      setMovie('avengers');
    } else {
      setMovie('spider-man');
    }
  };

  return (
    <>
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-5xl font-bold text-dark-200">Welcome!</Text>
        <Button
          title="Go to Movies"
          onPress={() => navigation.navigate('Movies')}
        />
        <Button
          title="Go to testFlatList"
          onPress={() => navigation.navigate('testFlatList')}
        />
        <Switch
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={movie === 'avengers' ? '#f5dd4b' : '#f4f3f4'}
          value={movie === 'avengers'}
          onValueChange={changeMovie}
        />
      </View>
      <View className="border-4 flex-1 bg-red-500 flex-row items-center justify-center border-indigo-300 border-solid ">
        <Text>Discover</Text>
        <Text>Discover the best movies and TV shows</Text>
      </View>
    </>
  );
}
