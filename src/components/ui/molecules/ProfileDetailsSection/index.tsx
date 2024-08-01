import { FC, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import IconI from "react-native-vector-icons/Ionicons";
import IconMC from "react-native-vector-icons/MaterialCommunityIcons";
import IconSL from "react-native-vector-icons/SimpleLineIcons";
import { MainProfileType } from "../../../../dataTypes";
import { calculateAge } from "../../../../helpers/Utils/Utils";
import styles from "./styles";

interface Props {
  profileDetails: MainProfileType[];
  isInProfileDetailsPage?: boolean;
  onPressHoroscope?: () => void;
}

const ProfileDetailsSection: FC<Props> = ({
  profileDetails,
  isInProfileDetailsPage = false,
  onPressHoroscope,
}) => {
  const {
    container,
    detailRowWrapper,
    detailsText,
    detailRowInnerWrapperLeft,
    detailRowInnerWrapperRight,
    seeMoreText,
    seeMoreWrapper,
    textButton,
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
          <Text style={detailsText}>{profileDetails[0]?.career || ""}</Text>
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
          <Text style={detailsText}>
            {calculateAge(profileDetails[0]?.dateOfBirth || "")}yrs
          </Text>
        </View>
        <View style={detailRowInnerWrapperRight}>
          <IconMC name="arrow-up-down" size={20} color={Colors.primary300} />
          <Text style={detailsText}>{profileDetails[0]?.height || ""}cm</Text>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={detailRowInnerWrapperLeft}>
          <IconSL name="graduation" size={20} color={Colors.primary300} />
          <Text style={detailsText}>{profileDetails[0]?.education || ""}</Text>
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
      {!isClickedSeeMore && !isInProfileDetailsPage ? (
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
          {isInProfileDetailsPage ? (
            <View style={detailRowWrapper}>
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <IconI
                  name="star-half-outline"
                  size={18}
                  style={{ paddingTop: 5 }}
                  color={Colors.primary600}
                />
                <TouchableOpacity style={textButton} onPress={onPressHoroscope}>
                  <Text style={detailsText}>
                    Check Horoscope Match (One free attempt left)
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : null}
          {!isInProfileDetailsPage ? (
            <View style={detailRowWrapper}>
              <View style={{ flexDirection: "row" }}>
                <Text>👋</Text>
                <Text style={detailsText}>
                  Bookworm by day, karaoke champion by night. Looking for
                  someone who can appreciate both my quiet side and my love for
                  belting out a good tune!
                </Text>
              </View>
            </View>
          ) : null}
          {!isInProfileDetailsPage ? (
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
          ) : null}
        </View>
      )}
    </View>
  );
};

export default ProfileDetailsSection;
