import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { store } from './Store';
import Home from './Home';
import DetailsScreen from './DetailsScreen';
import FlatListScreen from './FlatListScreen';
import CounterScreen from './CounterScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return <Provider store={store}>
  <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="FlatListScreen" component={FlatListScreen} />
        <Stack.Screen name="CounterScreen" component={CounterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  </Provider>
}
