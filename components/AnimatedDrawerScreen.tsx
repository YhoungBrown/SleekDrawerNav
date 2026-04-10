import { useDrawerProgress } from "@react-navigation/drawer";
import React, { ReactNode } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";

type Props = {
  children: ReactNode;
};

export default function AnimatedDrawerScreen({ children }: Props) {
  const progress = useDrawerProgress(); // SharedValue

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(progress.value, [0, 1], [1, 0.65]);

    const translateX = interpolate(progress.value, [0, 1], [0, 300]);

    const borderRadius = interpolate(progress.value, [0, 1], [0, 16]);

    return {
      transform: [{ scale }, { translateX }],
      borderRadius,
    };
  });

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F4F4", // similar to your COLOUR_LIGHT_GREY
    elevation: 10,
    overflow: "hidden",
  },
});
