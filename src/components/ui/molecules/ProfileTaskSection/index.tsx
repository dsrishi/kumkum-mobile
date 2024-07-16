import { Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";

interface Props {
  profileCompletion: number;
}

const ProfileTaskSection: FC<Props> = ({ profileCompletion }) => {
  const {
    container,
    profileTaskWrapper,
    profileTaskHeading,
    profileTaskSubText,
    iconWrapper,
    middleProfileTaskWrapper,
    profileTaskContentWrapper,
    profileTaskIconWrapper,
  } = styles();
  return (
    <View style={container}>
      <View style={profileTaskWrapper}>
        <View style={profileTaskContentWrapper}>
          <Text style={profileTaskHeading}>Complete your Profile</Text>
          <Text style={profileTaskSubText}>
            Profile Completion Status - {profileCompletion}%
          </Text>
          <Text style={profileTaskSubText}>
            Complete your profile to get noticed!
          </Text>
        </View>
        <View style={profileTaskIconWrapper}>
          <TouchableOpacity style={iconWrapper}>
            <IconF name="arrow-up-right" size={20} color={Colors.primary000} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={middleProfileTaskWrapper}>
        <View style={profileTaskContentWrapper}>
          <Text style={profileTaskHeading}>Enhance your Profile</Text>
          <Text style={profileTaskSubText}>
            Add more photos & videos for faster connections!
          </Text>
        </View>
        <View style={profileTaskIconWrapper}>
          <TouchableOpacity style={iconWrapper}>
            <IconF name="arrow-up-right" size={20} color={Colors.primary000} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={profileTaskWrapper}>
        <View style={profileTaskContentWrapper}>
          <Text style={profileTaskHeading}>Verify your Social Media</Text>
          <Text style={profileTaskSubText}>
            Attract a like-minded partner with verified badges!
          </Text>
        </View>
        <View style={profileTaskIconWrapper}>
          <TouchableOpacity style={iconWrapper}>
            <IconF name="arrow-up-right" size={20} color={Colors.primary000} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ProfileTaskSection;
