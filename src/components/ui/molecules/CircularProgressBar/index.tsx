import { Image, ImageSourcePropType, View } from "react-native";
import React, { FC } from "react";
import Svg, { Circle, G, Text } from "react-native-svg";

import { Colors } from "../../../../../globalStyles";
import styles from "./styles";
import { ActivityIndicator } from "react-native-paper";

interface Props {
  progress: number;
  size: number;
  imageSource: ImageSourcePropType;
  loading?: boolean;
}

const CircularProgressBar: FC<Props> = ({
  progress,
  size,
  imageSource,
  loading,
}) => {

  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  // Calculate the end point coordinates
  const angle = (2 * Math.PI * progress) / 100 - Math.PI / 2;
  const endX = (size + 50) / 2 + radius * Math.cos(angle);
  const endY = (size + 30) / 2 + radius * Math.sin(angle);

  const { imageContainer, image } = styles();
  return (
    <View
      style={{
        width: size + 50,
        height: size + 30,
        paddingRight: 20,
        paddingBottom: 10,
      }}
    >
      {!loading && (
        <Svg width={size + 50} height={size + 30}>
          <Circle
            fill="none"
            cx={(size + 50) / 2 - 30}
            cy={(size + 30) / 2 + 8}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <Circle
            stroke={Colors.primary000}
            fill="none"
            cx={(size + 50) / 2 - 30}
            cy={(size + 30) / 2 + 8}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={`rotate(-90, ${(size + 50) / 2 - 20}, ${(size + 30) / 2 - 10})`}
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
      )}
      <View style={[imageContainer, { zIndex: -1 }]}>
        {loading ? (
          <ActivityIndicator
            style={[
              image,
              {
                width: size - strokeWidth * 2,
                height: size - strokeWidth * 2,
                borderRadius: (size - strokeWidth * 2) / 2,
              },
            ]}
            size="small"
            animating={true}
            color={Colors.primary000}
          />
        ) : (
          <Image
            source={
              typeof imageSource === 'object' && 'uri' in imageSource && imageSource.uri !== undefined
                ? imageSource
                : require("../../../../assets/blankUser.png")
            }
            style={[
              image,
              {
                width: size - strokeWidth * 2,
                height: size - strokeWidth * 2,
                borderRadius: (size - strokeWidth * 2) / 2,
              },
            ]}
          />
        )}
      </View>
    </View>
  );
};

export default CircularProgressBar;
