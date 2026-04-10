import AnimatedDrawerScreen from "@/components/AnimatedDrawerScreen";
import React from "react";
import { Text, View } from "react-native";

const AccountsScreen = () => {
  return (
    <AnimatedDrawerScreen>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>AccountsScreen</Text>
      </View>
    </AnimatedDrawerScreen>
  );
};

export default AccountsScreen;
