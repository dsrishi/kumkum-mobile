import { Text, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import { ProgressBar } from "react-native-paper";
import styles from "./styles";

interface Props {
  progress?: number;
}

const ProfileProgressBarSection: FC<Props> = ({ progress }) => {
  const {
    progressBarWrapper,
    progressItemWrapper,
    progressBarView,
    ProgressTitle,
    contentIconView,
  } = styles();
  return (
    <View style={progressBarWrapper}>
      <View style={progressItemWrapper}>
        <ProgressBar
          style={progressBarView}
          progress={
            progress === 1 ? 1 : progress === 2 ? 1 : progress === 3 ? 1 : 0.5
          }
          color={Colors.secondary000}
        />
        <View
          style={{
            flexDirection: "row",
            alignSelf: "center",
            justifyContent: "center",
          }}
        >
          {progress === 1 || progress === 2 || progress === 3 ? (
            <IconF
              style={contentIconView}
              name={"check"}
              size={18}
              color={Colors.secondary000}
            />
          ) : null}
          <Text style={ProgressTitle}>Basic Info</Text>
        </View>
      </View>
      <View style={progressItemWrapper}>
        <ProgressBar
          style={progressBarView}
          progress={
            progress === 1 ? 0.5 : progress === 2 ? 1 : progress === 3 ? 1 : 0
          }
          color={Colors.secondary000}
        />
        <View
          style={{
            flexDirection: "row",
            alignSelf: "center",
            justifyContent: "center",
          }}
        >
          {progress === 2 || progress === 3 ? (
            <IconF
              style={contentIconView}
              name={"check"}
              size={18}
              color={Colors.secondary000}
            />
          ) : null}
          <Text style={ProgressTitle}>Deep Dives</Text>
        </View>
      </View>
      <View style={progressItemWrapper}>
        <ProgressBar
          style={progressBarView}
          progress={
            progress === 1 ? 0 : progress === 2 ? 0.5 : progress === 3 ? 1 : 0
          }
          color={Colors.secondary000}
        />
        <View
          style={{
            flexDirection: "row",
            alignSelf: "center",
            justifyContent: "center",
          }}
        >
          {progress === 3 ? (
            <IconF
              style={contentIconView}
              name={"check"}
              size={18}
              color={Colors.secondary000}
            />
          ) : null}
          <Text style={ProgressTitle}>Sparks</Text>
        </View>
      </View>
    </View>
  );
};

export default ProfileProgressBarSection;
