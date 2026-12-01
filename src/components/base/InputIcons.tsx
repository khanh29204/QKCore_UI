import React from "react";

import Svg, { Path } from "react-native-svg";

export interface InputIconProps {
  size?: number;
  color: string;
}

// Icon mặc định của InputView (nét 2, viewBox 24) — dùng khi app không truyền *Source.
const Base: React.FC<InputIconProps & { d: string }> = ({
  size = 20,
  color,
  d,
}) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <Path d={d} />
  </Svg>
);

export const ClearIcon = (p: InputIconProps) => (
  <Base {...p} d="M18 6 6 18M6 6l12 12" />
);

export const EyeIcon = (p: InputIconProps) => (
  <Base
    {...p}
    d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
  />
);

export const EyeOffIcon = (p: InputIconProps) => (
  <Base
    {...p}
    d="M3 3l18 18M10.6 5.1A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.7 0 3.2-.4 4.5-1M9.9 9.9a3 3 0 0 0 4.2 4.2"
  />
);

export const SearchIcon = (p: InputIconProps) => (
  <Base {...p} d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 21l-4.3-4.3" />
);
