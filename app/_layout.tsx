import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ orientation: "portrait_up" }} />
      <Stack.Screen
        name="landscape"
        options={{ animation: "none", orientation: "landscape_right" }}
      />
    </Stack>
  );
}
