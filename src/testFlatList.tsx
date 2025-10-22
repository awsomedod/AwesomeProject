import { FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

const TestFlatList = () => {
  const [data, setData] = useState<{ id: number; name: string }[]>(() => {
    const initialData: { id: number; name: string }[] = [];
    for (let i = 0; i < 100; i++) {
      initialData.push({ id: i, name: `Item ${i}` });
    }
    return initialData;
  });

  const onEndReached = () => {
    setData(prevData => {
      const newItems: { id: number; name: string }[] = [];
      const initialLength = prevData.length;
      for (let i = 0; i < 10; i++) {
        newItems.push({
          id: initialLength + i,
          name: `Item ${initialLength + i}`,
        });
      }
      return [...prevData, ...newItems];
    });
  };

  return (
    <SafeAreaView>
      <FlatList
        data={data}
        renderItem={({ item }) => <Text>{item.name}</Text>}
        keyExtractor={item => item.id.toString()}
        onEndReached={onEndReached}
        onEndReachedThreshold={1}
      />
    </SafeAreaView>
  );
};

export default TestFlatList;
