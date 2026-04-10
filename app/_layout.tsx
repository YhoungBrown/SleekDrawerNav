import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      {/* <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack> */}
      <Drawer>
        <Drawer.Screen
          name="(tabs)"
          options={{ headerShown: false, title: "Home" }}
        />
        <Drawer.Screen
          name="(Screens)/ServiceScreen"
          options={{ headerShown: false, title: "Service" }}
        />
        <Drawer.Screen
          name="(Screens)/AccountsScreen"
          options={{ title: "Accounts" }}
        />
        <Drawer.Screen
          name="(Screens)/ReportsScreen"
          options={{ title: "Reports" }}
        />
        <Drawer.Screen
          name="(Screens)/SettingsScreen"
          options={{ title: "Settings" }}
        />
      </Drawer>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
