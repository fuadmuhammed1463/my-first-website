import { View, Text, FlatList } from 'react-native';

export default function FlatListScreen() {
    const data = Array.from(
        { length: 100 },
        (_, i) => ({ id: i, name: `Item ${i + 1}` })
    );

    return (
        <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <View>
                    <Text>{item.name}</Text>
                </View>
            )}
        />
    );
}
