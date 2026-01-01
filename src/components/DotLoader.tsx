import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, ViewStyle } from "react-native";

/* ---------- Dot ---------- */

interface DotProps {
  delay: number;
  size: number;
  color: string;
}

const Dot: React.FC<DotProps> = ({ delay, size, color }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 400,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [delay, opacity]);

  return (
    <Animated.View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        marginHorizontal: size / 2,
        opacity,
      }}
    />
  );
};

/* ---------- Loader ---------- */

interface DotLoaderProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
}

const DotLoader: React.FC<DotLoaderProps> = ({
  size = 8,
  color = "#4A90E2",
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Dot delay={0} size={size} color={color} />
      <Dot delay={150} size={size} color={color} />
      <Dot delay={300} size={size} color={color} />
    </View>
  );
};

// export default DotLoader;
export default React.memo(DotLoader);


/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
});
