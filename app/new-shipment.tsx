import { Stack } from 'expo-router';
import NewShipmentScreen from '../src/screens/NewShipmentScreen';

export default function NewShipmentModal() {
  return (
    <>
      <Stack.Screen 
        options={{ 
          presentation: 'modal',
          headerShown: false,
        }} 
      />
      <NewShipmentScreen />
    </>
  );
}