import { Image, View } from "react-native";
import Svg, { Circle, G, Text } from "react-native-svg";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import { ImageSourcePropType } from "react-native";
import styles from "./styles";

interface Props {
  progress: number;
  size: number;
  imageSource: ImageSourcePropType;
}

const CircularProgressBar: FC<Props> = ({ progress, size, imageSource }) => {
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  // Calculate the end point coordinates
  const angle = (2 * Math.PI * progress) / 100 - Math.PI / 2;
  const endX = size / 2 + radius * Math.cos(angle);
  const endY = size / 2 + radius * Math.sin(angle);

  const { imageContainer, image } = styles();
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <Circle
          stroke={Colors.primary000}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90, ${size / 2}, ${size / 2})`}
        />
        <G transform={`translate(${endX - 10.5}, ${endY - 10.5})`}>
          <Circle cx={11} cy={11} r={11} fill={Colors.primary000} />
          <Text
            x={10.5}
            y={14}
            textAnchor="middle"
            fill="#fff"
            fontSize="8"
            fontWeight="bold"
          >
            {`${progress}%`}
          </Text>
        </G>
      </Svg>
      <View style={[imageContainer, { zIndex: -1 }]}>
        <Image
          source={imageSource}
          style={[
            image,
            {
              width: size - strokeWidth * 2,
              height: size - strokeWidth * 2,
              borderRadius: (size - strokeWidth * 2) / 2,
            },
          ]}
        />
      </View>
    </View>
  );
};

export default CircularProgressBar;
