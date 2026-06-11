import { View, Button} from 'react-native';

export default function Home({ navigation }){
 
    
    return <View>
      <Button 
        title="Goto Details" 
        onPress={()=> navigation.navigate('Details')} 
      />
      <Button 
        title="Goto FlatList" 
        onPress={()=> navigation.navigate('FlatListScreen')} 
      />
      <Button 
        title="Goto CounterScreen" 
        onPress={()=> navigation.navigate('CounterScreen')} 
      />
    </View>
}