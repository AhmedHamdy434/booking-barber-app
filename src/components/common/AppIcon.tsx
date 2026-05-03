import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

interface AppIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export const AppIcon = ({ 
  size = 24, 
  color = "#c5a159", 
  strokeWidth = 2 
}: AppIconProps) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Circle cx="6" cy="6" r="3" />
      <Path d="M8.12 8.12 12 12" />
      <Path d="M20 4 8.12 15.88" />
      <Circle cx="6" cy="18" r="3" />
      <Path d="M14.8 14.8 20 20" />
    </Svg>
  );
};
