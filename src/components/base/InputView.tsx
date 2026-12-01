import React, {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Icon from "./Icon";
import { ClearIcon, EyeIcon, EyeOffIcon } from "./InputIcons";
import { baseStyle } from "../../styles/base.style";
import { paddingStyle } from "../../styles/padding.style";
import { borderStyle, radiusStyle } from "../../styles/radius.style";
import { useQKTheme } from "../../provider/QKProvider";

// ─── Types ────────────────────────────────────────────────────────────────────

export type InputVariant = "outlined" | "filled" | "underline";

export interface InputViewProps extends Omit<TextInputProps, "onFocus"> {
  label?: string;
  variant?: InputVariant;
  /** Màu active (focus + label nổi) */
  activeColor?: string;
  /** Màu idle */
  idleColor?: string;
  /** Màu text */
  textColor?: string;
  /** Màu nền (chỉ dùng cho filled); mặc định theme.surfaceColor */
  fillColor?: string;
  containerStyle?: ViewStyle;
  onFocus?: (focus: boolean) => void;
  primaryColor?: string;
  backgroundColor?: string;
  /** Icon tùy biến; bỏ trống thì dùng icon SVG có sẵn của thư viện */
  iconCancelSource?: any;
  iconEyeSource?: any;
  iconEyeHideSource?: any;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const TIMING = { duration: 180 };

const LABEL_IDLE_SIZE = 15;
const LABEL_FLOAT_SIZE = 12;

const LABEL_IDLE_Y = 0;
const LABEL_FLOAT_Y = -22;

// ─── Component ────────────────────────────────────────────────────────────────

const InputView = forwardRef<TextInput, InputViewProps>(
  (
    {
      label,
      variant = "outlined",
      activeColor,
      idleColor,
      textColor,
      fillColor,
      containerStyle,
      secureTextEntry,
      onFocus,
      onChangeText,
      value,
      primaryColor,
      backgroundColor,
      iconCancelSource,
      iconEyeSource,
      iconEyeHideSource,
      ...props
    },
    ref,
  ) => {
    const theme = useQKTheme();
    const resolvedPrimaryColor = primaryColor ?? theme.primaryColor;
    const resolvedBackgroundColor = backgroundColor ?? theme.backgroundColor;
    const resolvedTextColor = textColor ?? theme.textColor;
    const resolvedIdleColor = idleColor ?? theme.inactiveColor;
    const resolvedFillColor = fillColor ?? theme.surfaceColor ?? "transparent";
    const resolvedActiveColor =
      activeColor ?? theme.activeColor ?? resolvedPrimaryColor;

    const [isFocused, setIsFocused] = useState(false);
    const [text, setText] = useState(value ?? "");
    const [isSecure, setIsSecure] = useState(secureTextEntry ?? false);

    const isPassword = secureTextEntry === true;
    const hasText = text.length > 0;
    const isFloating = isFocused || hasText;
    const isFilled = variant === "filled";
    const hasLabel = !!(label || props.placeholder);

    // Đồng bộ khi cha đổi `value` (reset form, điền sẵn...)
    useEffect(() => {
      if (value !== undefined && value !== text) setText(value);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    const floatAnim = useSharedValue(isFloating ? 1 : 0);
    const focusAnim = useSharedValue(0);

    // ── Handlers ──────────────────────────────────────────────────────────

    const handleFocus: TextInputProps["onFocus"] = useCallback(() => {
      setIsFocused(true);
      floatAnim.set(withTiming(1, TIMING));
      focusAnim.set(withTiming(1, TIMING));
      onFocus?.(true);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [onFocus]);

    const handleBlur: TextInputProps["onBlur"] = useCallback(() => {
      setIsFocused(false);
      focusAnim.set(withTiming(0, TIMING));
      if (!hasText) {
        floatAnim.set(withTiming(0, TIMING));
      }
      onFocus?.(false);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [hasText, onFocus]);

    const handleChangeText = useCallback(
      (t: string) => {
        setText(t);
        if (t.length > 0) {
          floatAnim.set(withTiming(1, TIMING));
        } else if (!isFocused) {
          floatAnim.set(withTiming(0, TIMING));
        }
        onChangeText?.(t);
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [isFocused, onChangeText],
    );

    const handleClear = useCallback(() => {
      setText("");
      // Dùng ref được forward từ ngoài nếu có
      if (typeof ref === "object" && ref?.current) {
        ref.current.clear();
      }
      onChangeText?.("");
      if (!isFocused) {
        floatAnim.set(withTiming(0, TIMING));
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isFocused, onChangeText, ref]);

    const focusInput = useCallback(() => {
      if (typeof ref === "object" && ref?.current) {
        ref.current.focus();
      }
    }, [ref]);

    // ── Animated styles ────────────────────────────────────────────────────

    const labelStyle = useAnimatedStyle(() => {
      const color = interpolateColor(
        focusAnim.get(),
        [0, 1],
        [resolvedIdleColor, resolvedActiveColor],
      );

      // filled: label thu nhỏ và nằm trong ô, phía trên text
      if (isFilled) {
        return {
          color,
          fontSize: interpolate(floatAnim.get(), [0, 1], [16, 12]),
          lineHeight: interpolate(floatAnim.get(), [0, 1], [24, 16]),
          transform: [
            { translateY: interpolate(floatAnim.get(), [0, 1], [8, 0]) },
          ],
        };
      }

      return {
        fontSize: interpolate(
          floatAnim.get(),
          [0, 1],
          [LABEL_IDLE_SIZE, LABEL_FLOAT_SIZE],
        ),
        transform: [
          {
            translateY: interpolate(
              floatAnim.get(),
              [0, 1],
              [LABEL_IDLE_Y, LABEL_FLOAT_Y],
            ),
          },
        ],
        color,
      };
    });

    const borderAnimStyle = useAnimatedStyle(() => {
      const borderColor = interpolateColor(
        focusAnim.get(),
        [0, 1],
        [resolvedIdleColor, resolvedActiveColor],
      );

      // filled: viền cùng màu nền khi idle (không thấy), hiện màu active khi focus
      if (isFilled) {
        return {
          borderColor: interpolateColor(
            focusAnim.get(),
            [0, 1],
            [resolvedFillColor, resolvedActiveColor],
          ),
        };
      }

      if (variant === "outlined") {
        return {
          borderColor,
          borderWidth: interpolate(focusAnim.get(), [0, 1], [1, 1.8]),
        };
      }
      return {
        borderBottomColor: borderColor,
        borderBottomWidth: interpolate(focusAnim.get(), [0, 1], [1, 2]),
      };
    });

    const notchStyle = useAnimatedStyle(() => ({
      opacity: floatAnim.get(),
    }));

    // ── Container style theo variant ───────────────────────────────────────

    const variantContainerStyle = useMemo(() => {
      const style = {
        outlined: styles.outlinedContainer,
        filled: {
          ...styles.filledContainer,
          backgroundColor: resolvedFillColor,
        },
        underline: styles.underlineContainer,
      };
      return style;
    }, [resolvedFillColor]);

    // ── Icons ──────────────────────────────────────────────────────────────

    const renderRightIcons = useCallback(() => {
      const icons: React.ReactNode[] = [];

      if (hasText) {
        icons.push(
          <Pressable
            key="clear"
            onPress={handleClear}
            style={styles.iconBtn}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel="Clear text"
          >
            {iconCancelSource ? (
              <Icon
                source={iconCancelSource}
                size={20}
                tintColor={resolvedIdleColor}
              />
            ) : (
              <ClearIcon color={resolvedIdleColor} />
            )}
          </Pressable>,
        );
      }

      if (isPassword) {
        icons.push(
          <Pressable
            key="eye"
            onPress={() => setIsSecure((prev) => !prev)}
            style={styles.iconBtn}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={isSecure ? "Show password" : "Hide password"}
          >
            {iconEyeSource || iconEyeHideSource ? (
              <Icon
                source={isSecure ? iconEyeSource : iconEyeHideSource}
                size={20}
                tintColor={resolvedIdleColor}
              />
            ) : isSecure ? (
              <EyeIcon color={resolvedIdleColor} />
            ) : (
              <EyeOffIcon color={resolvedIdleColor} />
            )}
          </Pressable>,
        );
      }

      if (icons.length === 0) return true;
      return <View style={styles.rightIcons}>{icons}</View>;
    }, [
      handleClear,
      hasText,
      resolvedIdleColor,
      isPassword,
      isSecure,
      iconCancelSource,
      iconEyeSource,
      iconEyeHideSource,
    ]);

    // ── Render ─────────────────────────────────────────────────────────────

    return (
      <View style={[styles.wrapper, containerStyle]}>
        <Pressable onPress={focusInput} style={!isFilled && paddingStyle.v[10]}>
          <Animated.View
            style={[
              styles.container,
              variantContainerStyle[variant],
              borderAnimStyle,
            ]}
          >
            {hasLabel && (
              <>
                {variant === "outlined" && (
                  <Animated.View style={[styles.notch, notchStyle]} />
                )}
                <Animated.Text
                  style={
                    isFilled
                      ? [styles.label, styles.filledLabel, labelStyle]
                      : [
                          styles.label,
                          baseStyle.center,
                          labelStyle,
                          radiusStyle[8],
                          (hasText || isFocused) && {
                            backgroundColor: resolvedBackgroundColor,
                          },
                          (isFocused || hasText) && borderStyle.s1,
                          hasText && { borderColor: resolvedIdleColor },
                          isFocused && { borderColor: resolvedPrimaryColor },
                        ]
                  }
                  numberOfLines={1}
                >
                  {label || props.placeholder}
                </Animated.Text>
              </>
            )}

            <View style={styles.inputRow}>
              <TextInput
                ref={ref}
                style={[
                  { fontFamily: theme.fontFamily },
                  styles.input,
                  isFilled && styles.filledInput,
                  isFilled && hasLabel && styles.filledInputLabeled,
                  { color: resolvedTextColor },
                ]}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChangeText={handleChangeText}
                value={text}
                secureTextEntry={isSecure}
                placeholderTextColor={resolvedIdleColor}
                {...props}
                placeholder=""
              />
              {renderRightIcons()}
            </View>
          </Animated.View>
        </Pressable>
      </View>
    );
  },
);

InputView.displayName = "InputView";

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    position: "relative",
  },
  // cao 56, bo 16, viền 2 (trong suốt khi idle) + padding 14 => lề 16 như thiết kế
  filledContainer: {
    borderRadius: 16,
    borderWidth: 2,
    minHeight: 56,
    paddingVertical: 0,
  },
  filledInput: {
    fontSize: 16,
  },
  // chừa 16 phía trên cho label nhỏ: label 16 + text 24 = 40, căn giữa ô
  filledInputLabeled: {
    marginTop: 16,
  },
  filledLabel: {
    left: 14,
    paddingHorizontal: 0,
    top: 6,
  },
  iconBtn: {
    padding: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    minHeight: 24,
    paddingVertical: 0,
  },
  inputRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  label: {
    left: 14,
    paddingHorizontal: 2,
    position: "absolute",
    top: "50%",
    zIndex: 1,
  },
  notch: {
    // backgroundColor: '#fff',
    height: 3,
    left: 10,
    position: "absolute",
    top: -1,
    width: 60,
    zIndex: 0,
  },
  outlinedContainer: {
    borderRadius: 99,
    borderWidth: 1,
  },
  rightIcons: {
    alignItems: "center",
    flexDirection: "row",
    marginLeft: 4,
    marginRight: -8,
  },
  underlineContainer: {
    borderBottomWidth: 1,
    paddingHorizontal: 0,
  },
  wrapper: {
    width: "100%",
  },
});

export default InputView;
