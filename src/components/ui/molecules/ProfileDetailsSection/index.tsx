import { FC, useState } from "react";
import { Text, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import IconI from "react-native-vector-icons/Ionicons";
import IconMC from "react-native-vector-icons/MaterialCommunityIcons";
import IconSL from "react-native-vector-icons/SimpleLineIcons";
import styles from "./styles";

const ProfileDetailsSection: FC = () => {
  const {
    container,
    detailRowWrapper,
    detailsText,
    detailRowInnerWrapperLeft,
    detailRowInnerWrapperRight,
    seeMoreText,
    seeMoreWrapper,
  } = styles();

  const [isClickedSeeMore, setIsClickedSeeMore] = useState<boolean>(false);

  return (
    <View style={container}>
      <View style={detailRowWrapper}>
        <View style={detailRowInnerWrapperLeft}>
          <IconI
            name="shield-checkmark-outline"
            size={20}
            color={Colors.primary300}
          />
          <Text style={detailsText}>Phone, Email</Text>
        </View>
        <View style={detailRowInnerWrapperRight}>
          <IconI name="briefcase-outline" size={20} color={Colors.primary300} />
          <Text style={detailsText}>Software Engineer</Text>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={detailRowInnerWrapperLeft}>
          <IconI name="location-outline" size={20} color={Colors.primary300} />
          <Text style={detailsText}>Jaffna, SL</Text>
        </View>
        <View style={detailRowInnerWrapperRight}>
          <IconI
            name="heart-half-outline"
            size={20}
            color={Colors.primary300}
          />
          <Text style={detailsText}>Single</Text>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={detailRowInnerWrapperLeft}>
          <IconMC
            name="cake-variant-outline"
            size={20}
            color={Colors.primary300}
          />
          <Text style={detailsText}>31yrs</Text>
        </View>
        <View style={detailRowInnerWrapperRight}>
          <IconMC name="arrow-up-down" size={20} color={Colors.primary300} />
          <Text style={detailsText}>154cm</Text>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={detailRowInnerWrapperLeft}>
          <IconSL name="graduation" size={20} color={Colors.primary300} />
          <Text style={detailsText}>Bachelor's Degree</Text>
        </View>
        <View style={detailRowInnerWrapperRight}>
          <IconMC
            name="palette-swatch-outline"
            size={20}
            color={Colors.primary300}
          />
          <Text style={detailsText}>Looking for a Single</Text>
        </View>
      </View>
      {!isClickedSeeMore ? (
        <View style={seeMoreWrapper}>
          <Text
            style={seeMoreText}
            onPress={() => {
              setIsClickedSeeMore(true);
            }}
          >
            See more
          </Text>
        </View>
      ) : (
        <View>
          <View style={detailRowWrapper}>
            <View style={detailRowInnerWrapperLeft}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>Workout, Sometimes</Text>
            </View>
            <View style={detailRowInnerWrapperRight}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>Average body shape</Text>
            </View>
          </View>
          <View style={detailRowWrapper}>
            <View style={detailRowInnerWrapperLeft}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>Never Drink</Text>
            </View>
            <View style={detailRowInnerWrapperRight}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>Don’t Smoke</Text>
            </View>
          </View>
          <View style={detailRowWrapper}>
            <View style={{ flexDirection: "row" }}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>Looking for something casual</Text>
            </View>
          </View>
          <View style={detailRowWrapper}>
            <View style={{ flexDirection: "row" }}>
              <Text>👋</Text>
              <Text style={detailsText}>
                Bookworm by day, karaoke champion by night. Looking for someone
                who can appreciate both my quiet side and my love for belting
                out a good tune!
              </Text>
            </View>
          </View>
          <View style={seeMoreWrapper}>
            <Text
              style={seeMoreText}
              onPress={() => {
                setIsClickedSeeMore(false);
              }}
            >
              See less
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default ProfileDetailsSection;
