# Components Guide

_Đọc bằng [Tiếng Việt](COMPONENTS.vi.md)_

This document provides an in-depth look at all the UI components exported by `QKCore-ui`.

---

## 1. InputView

A highly animated text input supporting floating labels, multi-variant borders, and custom icons.

**Props:**

- `variant` (`'outlined' | 'filled' | 'underline'`): Determines the container style. Default is `outlined`. `filled` is a flat field (min height 56, radius 16, no border when idle, 2px `activeColor` border on focus); its label shrinks and sits **inside** the field above the text (no notch, `backgroundColor` unused). `outlined` and `underline` are unchanged.
- `label` (`string`): The text that floats to the top when focused or when text is entered.
- `activeColor` (`string`): Color of the label and border when focused. Overrides `primaryColor`.
- `idleColor` (`string`): Color of the label and border when unfocused. Default is `#999`.
- `textColor` (`string`): Color of the entered text. Default is `#000000`.
- `primaryColor` (`string`): Fallback active color.
- `backgroundColor` (`string`): Background color of the floating label to match your app's background.
- `fillColor` (`string`): Background color for the `filled` variant. Default is theme `surfaceColor`, else `transparent`.
- `iconCancelSource` (`any`): Optional image source for the clear (X) icon (only appears when text exists). Omit to use the built-in SVG icon (`ClearIcon`).
- `iconEyeSource` / `iconEyeHideSource` (`any`): Optional image sources for the password visibility toggle (used if `secureTextEntry` is true). Omit to use built-in `EyeIcon` / `EyeOffIcon` (shown = secure, tap to reveal).
- `value` changes from the parent are synced into the input.
- `onFocus` (`(focus: boolean) => void`): Callback triggered on focus state changes.
- Inherits all standard `TextInputProps` (e.g. `onChangeText`, `value`, `secureTextEntry`).

---

## 2. Dialog

A fully animated, gesture-driven modal component using Reanimated and Worklets. Native haptic feedback is integrated natively.

**Props:**

- `visible` (`boolean`): Controls whether the dialog is shown.
- `onDismiss` (`() => void`): Callback triggered when the backdrop is pressed, or when dismissed via swipe gesture.
- `position` (`'bottom' | 'top' | 'left' | 'right' | 'center'`): Where the dialog originates and rests. Center position uses a scale animation; others use a slide (translation) animation.
- `disableDrag` (`boolean`): If true, prevents dismissing the dialog via swipe gesture.
- `dragHandleOnly` (`boolean`): If true, only areas wrapped in `<DialogDragHandle>` can drag/dismiss the dialog; the rest of the dialog ignores the pan gesture (Default `false`).
- `disableAnimation` (`boolean`): If true, shows and dismisses the dialog without animations.
- `dismissThreshold` (`number`): The fraction of the dialog's size that must be dragged to trigger a dismiss (Default `0.3`).
- `dismissVelocity` (`number`): The velocity threshold for a flick to dismiss (Default `800`).
- `backdropColor` (`string`): Color of the backdrop (Default `#000`).
- `backdropOpacity` (`number`): Opacity of the backdrop (Default `0.5`).
- `disableHaptic` (`boolean`): Set to `true` to disable haptic feedback when the dialog enters.
- `hapticType` (`HapticType`): Type of haptic to trigger on enter. Default is `'impactLight'`.
- `contentStyle` (`StyleProp<ViewStyle>`): Custom style for the inner container.

---

## 3. Button

An interactive button with a scale-down animation on press and native haptic integration.

**Props:**

- `label` (`string`): Text displayed.
- `variant` (`'solid' | 'tonal' | 'danger' | 'outline' | 'ghost'`): Button style variant. `tonal` uses theme `surfaceColor`; `danger` uses theme `dangerColor` at 16% alpha (6-digit hex).
- `loading` (`boolean`): Shows an `ActivityIndicator` and disables the button.
- `primaryColor` (`string`): Used as the background for `solid`, and border/text for `outline`/`ghost`.
- `onPrimaryColor` (`string`): Text color for `solid` variant.
- `disableHaptic` (`boolean`): Disables the `impactLight` on tap and `impactHeavy` on long press.
- `labelStyle` (`TextStyle`): Style for the inner text.
- Inherits all `TouchableOpacityProps`.

---

## 4. Slider

A continuous slider component built entirely with Reanimated and Gesture Handler for 60fps performance.

**Props:**

- `value` (`number`): Current value.
- `min` / `max` (`number`): Boundaries. Defaults are `0` and `100`.
- `step` (`number`): Snaps the value to multiples of `step`. Defaults to `0` (continuous).
- `onChange` (`(value: number) => void`): Triggers constantly while dragging.
- `onChangeEnd` (`(value: number) => void`): Triggers when the user releases the thumb.
- `trackColor` (`string`): Inactive track color.
- `fillColor` (`string`): Active track (filled) color.
- `thumbColor` (`string`): Color of the draggable thumb.
- `thumbSize` (`number`): Diameter of the thumb.
- `trackHeight` (`number`): Thickness of the track.
- `disabled` (`boolean`): Disables interaction and reduces opacity.

---

## 5. Progressbar

Provides both `ProgressLinear` and `ProgressCircular` components. Smoothly animates value changes.

**LinearProgressProps (`ProgressLinear`):**

- `value` (`number`): `0-100`.
- `direction` (`'horizontal' | 'vertical'`).
- `notSmooth` (`boolean`): Disables the spring animation when value changes.
- `color` / `trackColor` (`string`): Fill and background colors.
- `thickness` (`number`): Thickness of the bar.
- `length` (`number | string`): Total length (width if horizontal, height if vertical).
- `label` (`'inside' | 'outside' | 'none'`): Where to render the percentage text.

**CircularProgressProps (`ProgressCircular`):**

- `value` (`number`): `0-100`.
- `radius` (`number`): Radius of the circle.
- `strokeWidth` (`number`): Thickness of the circular stroke.
- `color` / `trackColor` (`string`).
- `label` (`'inside' | 'outside' | 'none'`).

---

## 6. Switch

An animated boolean toggle switch.

**Props:**

- `value` (`boolean`): Current state.
- `onValueChange` (`(value: boolean) => void`): Callback.
- `onColor` / `offColor` (`string`): Track colors.
- `disabled` (`boolean`).

---

## 7. Avatar

A rounded image component powered by `react-native-turbo-image`.

**Props:**

- `source` (`Source | ImageRequireSource`): Image source.
- `size` (`number`): Automatically applies to both `width` and `height`, and applies a full border radius.
- `onPress` (`() => void`): If provided, the Avatar is wrapped in a `TouchableOpacity`.

---

## 8. Badge

A small UI element typically used for notification counts.

**Props:**

- `label` (`string` | `number`).
- `textColor` (`string`).
- `backgroundColor` (`ColorValue`).

---

## 9. TouchableOpacity

A custom touchable wrapper that provides a subtle scale animation on press and integrates native haptics.

**Props:**

- `disableHaptic` (`boolean`): Disables `impactLight` on tap.
- `disableScale` (`boolean`): Disables the scale-down animation on press (Default `false`).
- `center` (`boolean`): Automatically applies `alignItems: 'center'` and `justifyContent: 'center'`.
- Inherits `TouchableOpacityProps`.

---

## 10. Radio & RadioGroup

An animated Radio component supporting customizable layout directions (`row` or `column`), label positioning (`right`, `left`, `top`, `bottom`), and custom container/label/radio circle styling.

**RadioGroup Props:**

- `value` (`string`): Selected radio value.
- `onChange` (`(value: string) => void`): Callback triggered when a radio option is selected.
- `direction` (`'column' | 'row'`): Layout direction of the radio group items (Default: `'column'`).
- `labelPosition` (`'right' | 'left' | 'top' | 'bottom'`): Default label position relative to the radio circle for child radio buttons.
- `activeColor` / `inactiveColor` (`string`): Colors when selected and unselected.
- `labelStyle` (`StyleProp<TextStyle>`): Default style for all child labels.
- `style` (`StyleProp<ViewStyle>`): Container style for the radio group layout.

**RadioButton Props:**

- `label` (`string`): Label text.
- `value` (`string`): Value associated with the option.
- `selected` (`boolean`): Explicit selection override if used outside `RadioGroup`.
- `color` (`string`): Overrides active color for this option.
- `labelPosition` (`'right' | 'left' | 'top' | 'bottom'`): Position of label relative to the radio circle (Default: `'right'`).
- `disabled` (`boolean`): Disables option interaction.
- `numberOfLines` (`number`): Limits text lines to prevent overflow.
- `style` (`StyleProp<ViewStyle>`): Custom container style for the option.
- `labelStyle` (`StyleProp<TextStyle>`): Custom style for the label text.
- `radioStyle` (`StyleProp<ViewStyle>`): Custom style for the outer radio circle.
- `innerStyle` (`StyleProp<ViewStyle>`): Custom style for the inner animated dot.
