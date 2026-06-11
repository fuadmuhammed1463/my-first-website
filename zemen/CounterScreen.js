import { View, Button, Text } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { increase, decrease, reset } from './CounterSlice';

export default function CounterScreen() {
    const counter = useSelector(state => state.counter.value);
    const dispatch = useDispatch();

    return <View>
        <Text style={{ fontSize: 54, textAlign: 'center'  }}>{counter}</Text>
        <Button title="Increase" onPress={()=> dispatch(increase())} />
        <Button title="Decrease" onPress={()=> dispatch(decrease())} />
        <Button title="Reset" onPress={()=> dispatch(reset())} />
    </View>
}