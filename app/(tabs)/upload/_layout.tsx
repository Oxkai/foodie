import { Stack } from 'expo-router';

export default function UploadLayout() {
  return (
    <Stack screenOptions={{ 
      headerShown: false,
      animation: "none", // Removes animation
    }}>
      <Stack.Screen name="index" />
    </Stack>
  );
}
