import { Stack } from 'expo-router';
import { colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'TEST',
          headerTransparent: false,
          headerStyle: { backgroundColor: colors.background },
        }}
      />
    </Stack>
  );
}
