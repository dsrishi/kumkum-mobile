import { Text, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import { ProgressBar } from "react-native-paper";
import styles from "./styles";

const ProfileProgressBarSection: FC = () => {
  const {
    progressBarWrapper,
    progressItemWrapper,
    progressBarView,
    ProgressTitle,
  } = styles();
  return (
    <View style={progressBarWrapper}>
      <View style={progressItemWrapper}>
        <ProgressBar
          style={progressBarView}
          progress={0.5}
          color={Colors.secondary000}
        />
        <Text style={ProgressTitle}>Basic Info</Text>
      </View>
      <View style={progressItemWrapper}>
        <ProgressBar
          style={progressBarView}
          progress={0}
          color={Colors.secondary000}
        />
        <Text style={ProgressTitle}>Deep Dives</Text>
      </View>
      <View style={progressItemWrapper}>
        <ProgressBar
          style={progressBarView}
          progress={0}
          color={Colors.secondary000}
        />
        <Text style={ProgressTitle}>Sparks</Text>
      </View>
    </View>
  );
};

export default ProfileProgressBarSection;
