import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack screenOptions={{ 
      headerShown: false,
      animation: "none", // Removes animation
    }}>
      <Stack.Screen name="index" />
    </Stack>
  );
}
