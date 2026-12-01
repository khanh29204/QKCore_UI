import React, { useEffect } from "react";

import { Pressable, StyleSheet } from "react-native";

import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useQKTheme } from "../../provider/QKProvider";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  onColor?: string;
  offColor?: string;
  thumbColor?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const TRACK_W = 52;
const TRACK_H = 32;
const THUMB_SIZE = 24;
const THUMB_PADDING = (TRACK_H - THUMB_SIZE) / 2;
const THUMB_ON = TRACK_W - THUMB_SIZE - THUMB_PADDING;
const THUMB_OFF = THUMB_PADDING;

const SPRING = { damping: 18, stiffness: 280, mass: 0.6 };

// ─── Component ────────────────────────────────────────────────────────────────

const Switch: React.FC<SwitchProps> = ({
  value,
  onValueChange,
  onColor,
  offColor,
  thumbColor,
  disabled = false,
  accessibilityLabel,
}) => {
  const theme = useQKTheme();
  const resolvedOnColor = onColor ?? theme.activeColor;
  const resolvedOffColor = offColor ?? theme.inactiveColor;

  const progress = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    progress.set(withSpring(value ? 1 : 0, SPRING));
  }, [value, progress]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [resolvedOffColor, resolvedOnColor],
    ),
  }));

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(progress.value, [0, 1], [THUMB_OFF, THUMB_ON]),
      },
    ],
  }));

  return (
    <Pressable
      onPress={() => {
        if (!disabled) onValueChange(!value);
      }}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled }}
      // Track cao 32, cộng hitSlop để vùng chạm đạt 48
      hitSlop={8}
      style={disabled ? styles.opacity_disabled : styles.opacity_enabled}
    >
      <Animated.View style={[styles.track, trackStyle]}>
        <Animated.View
          style={[
            styles.thumb,
            { backgroundColor: thumbColor ?? theme.onPrimaryColor },
            thumbStyle,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
};

export default Switch;

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  opacity_disabled: {
    opacity: 0.4,
  },
  opacity_enabled: {
    opacity: 1,
  },
  thumb: {
    borderRadius: THUMB_SIZE / 2,
    height: THUMB_SIZE,
  },
  track: {
    borderRadius: TRACK_H / 2,
    height: TRACK_H,
    justifyContent: "center",
    width: TRACK_W,
  },
});
