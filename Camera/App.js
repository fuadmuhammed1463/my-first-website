import { useState, useRef, useEffect } from 'react';
import { camera, cameraView } from 'expo-camera';
import { View, Button, Text, Image } from 'react-native';

export default function App() {
  const [hasPermission, setHasPermission] = useState(null);
  const [photo, setPhoto] = useState(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { status } = await camera.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();

  return (
    <View>

    </View>
  );
}