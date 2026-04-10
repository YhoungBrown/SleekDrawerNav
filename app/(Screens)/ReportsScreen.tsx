import AnimatedDrawerScreen from "@/components/AnimatedDrawerScreen";
import React from "react";
import { Text, View } from "react-native";

const ReportsScreen = () => {
  return (
    <AnimatedDrawerScreen>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Text>ReportsScreen</Text>
      </View>
    </AnimatedDrawerScreen>
  );
};

export default ReportsScreen;
