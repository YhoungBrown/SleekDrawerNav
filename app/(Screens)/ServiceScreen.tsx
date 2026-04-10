import AnimatedDrawerScreen from "@/components/AnimatedDrawerScreen";
import React from "react";
import { Text, View } from "react-native";

const ServiceScreen = () => {
  return (
    <AnimatedDrawerScreen>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>ServiceScreen</Text>
      </View>
    </AnimatedDrawerScreen>
  );
};

export default ServiceScreen;
