import AnimatedDrawerScreen from "@/components/AnimatedDrawerScreen";
import React from "react";
import { Text, View } from "react-native";

const SettingsScreen = () => {
  return (
    <AnimatedDrawerScreen>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>SettingsScreen</Text>
      </View>
    </AnimatedDrawerScreen>
  );
};

export default SettingsScreen;
