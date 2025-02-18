import { FC, useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import IconI from "react-native-vector-icons/Ionicons";
import IconMC from "react-native-vector-icons/MaterialCommunityIcons";
import IconSL from "react-native-vector-icons/SimpleLineIcons";
import { MainProfileType } from "../../../../dataTypes";
import { calculateAge } from "../../../../helpers/Utils/Utils";
import styles from "./styles";
import { getQuestionAnswer } from "../../../../services/ProfileServices/ProfileService";
import { ActivityIndicator } from "react-native-paper";
import { useGlobalContext } from "../../../../context/globalStore";

interface Props {
  profileDetails: MainProfileType;
  phone?: string;
  maritalStatus?: string;
  location?: string;
  isInProfileDetailsPage?: boolean;
  onPressHoroscope?: () => void;
  loading?: boolean;
  isHideUserAuth?: boolean;
}

const ProfileDetailsSection: FC<Props> = ({
  profileDetails,
  isInProfileDetailsPage = false,
  onPressHoroscope,
  phone,
  maritalStatus,
  location,
  loading,
  isHideUserAuth = false,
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
  const { profileData } = useGlobalContext();
  const [isClickedSeeMore, setIsClickedSeeMore] = useState<boolean>(false);
  const [relationshipStatus, setRelationshipStatus] = useState<string>("");
  const [Workout, setWorkout] = useState<string>("");
  const [bodyShape, setBodyShape] = useState<string>("");
  const [drink, setDrink] = useState<string>("");
  const [smoke, setSmoke] = useState<string>("");
  const [casual, setCasual] = useState<string>("");

  async function fetchQuetionAnswer(quickPickId: string) {
    const data = await getQuestionAnswer(quickPickId);
    if (data?.error) {
      console.log("fetchQuetionAnswer error", data?.error);
    } else {
      if (quickPickId === "1d9e4eb5-acfb-47f8-923e-e2b38f0d6c41") {
        setRelationshipStatus(data?.data?.answer);
      }
      if (quickPickId === "2393f869-824f-4d39-b88c-922c058a313f") {
        setWorkout(data?.data?.answer);
      }
      if (quickPickId === "660d34f8-31f0-4a3c-bc88-78534d5820e6") {
        setBodyShape(data?.data?.answer);
      }
      if (quickPickId === "cc6d19e8-a936-41f4-a93e-041aabc563f7") {
        setDrink(data?.data?.answer);
      }
      if (quickPickId === "aea93db5-9c63-4f43-b5ae-7a11425edb68") {
        setSmoke(data?.data?.answer);
      }
      if (quickPickId === "3d2bff22-e5f3-4129-9c53-c21070811a22") {
        setCasual(data?.data?.answer);
      }
    }
  }

  useEffect(() => {
    fetchQuetionAnswer("1d9e4eb5-acfb-47f8-923e-e2b38f0d6c41");
    fetchQuetionAnswer("2393f869-824f-4d39-b88c-922c058a313f");
    fetchQuetionAnswer("660d34f8-31f0-4a3c-bc88-78534d5820e6");
    fetchQuetionAnswer("cc6d19e8-a936-41f4-a93e-041aabc563f7");
    fetchQuetionAnswer("aea93db5-9c63-4f43-b5ae-7a11425edb68");
    fetchQuetionAnswer("3d2bff22-e5f3-4129-9c53-c21070811a22");
  }, [JSON.stringify(profileData)]);

  type DetailItem = {
    icon: JSX.Element;
    text: string | number | undefined;
  };

  const ProfileDetailRow = () => {
    // Create initial data array with all possible items
    const allDetails: DetailItem[] = [
      {
        icon: (
          <IconI name="briefcase-outline" size={20} color={Colors.primary300} />
        ),
        text: profileDetails?.career && profileDetails?.career,
      },
      {
        icon: (
          <IconI name="location-outline" size={20} color={Colors.primary300} />
        ),
        text: location && location,
      },
      {
        icon: (
          <IconI
            name="heart-half-outline"
            size={20}
            color={Colors.primary300}
          />
        ),
        text: maritalStatus && maritalStatus,
      },
      {
        icon: (
          <IconMC
            name="cake-variant-outline"
            size={20}
            color={Colors.primary300}
          />
        ),
        text:
          profileDetails?.dateOfBirth &&
          `${calculateAge(profileDetails.dateOfBirth)}yrs`,
      },
      {
        icon: (
          <IconMC name="arrow-up-down" size={20} color={Colors.primary300} />
        ),
        text:
          profileDetails?.height?.toString() && profileDetails?.height !== 1
            ? `${profileDetails?.height.toString()} cm`
            : "",
      },
      {
        icon: <IconSL name="graduation" size={20} color={Colors.primary300} />,
        text: profileDetails?.education && profileDetails?.education,
      },
    ];

    // Filter out invalid entries and create a single array of valid items
    const validDetails = allDetails.filter((item) => item.text);

    // Distribute details between left and right columns
    const leftDetails: DetailItem[] = [];
    const rightDetails: DetailItem[] = [];

    validDetails.forEach((item, index) => {
      if (index % 2 === 0) {
        leftDetails.push(item);
      } else {
        rightDetails.push(item);
      }
    });

    return leftDetails.map((leftItem: DetailItem, index: number) => (
      <View key={index} style={detailRowWrapper}>
        <View key={leftItem.text} style={detailRowInnerWrapperLeft}>
          {leftDetails[index].icon}
          <Text style={detailsText}>{leftItem.text}</Text>
        </View>
        {rightDetails[index] && (
          <View
            key={rightDetails[index].text}
            style={detailRowInnerWrapperRight}
          >
            {rightDetails[index].icon}
            <Text style={detailsText}>{rightDetails[index].text}</Text>
          </View>
        )}
      </View>
    ));
  };

  return loading ? (
    <ActivityIndicator
      style={{
        alignSelf: "center",
        justifyContent: "center",
        flex: 8,
        paddingVertical: 20,
      }}
      size="large"
      animating={true}
      color={Colors.primary000}
    />
  ) : (
    <View style={container}>
      {!isInProfileDetailsPage
        ? !isHideUserAuth && (
            <View style={detailRowWrapper}>
              <View style={{ flexDirection: "row" }}>
                <IconI
                  name="shield-checkmark-outline"
                  size={20}
                  color={Colors.primary300}
                />
                <Text style={detailsText}>
                  {(phone ? phone + ", " : "") + profileDetails?.email
                    ? profileDetails?.email
                    : "Not provided"}
                </Text>
              </View>
            </View>
          )
        : null}
      <View
        style={{
          paddingBottom: 10,
        }}
      >
        <ProfileDetailRow />
      </View>
      {/* <View style={detailRowWrapper}>
        <View style={detailRowInnerWrapperLeft}>
          <IconI name="briefcase-outline" size={20} color={Colors.primary300} />
          <Text style={detailsText}>
            {profileDetails?.career || "Not provided"}
          </Text>
        </View>
        <View style={detailRowInnerWrapperRight}>
          <IconI name="location-outline" size={20} color={Colors.primary300} />
          <Text style={detailsText}>{location || "Not provided"}</Text>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={detailRowInnerWrapperLeft}>
          <IconI
            name="heart-half-outline"
            size={20}
            color={Colors.primary300}
          />
          <Text style={detailsText}>{maritalStatus || "Not provided"}</Text>
        </View>
        <View style={detailRowInnerWrapperRight}>
          <IconMC
            name="cake-variant-outline"
            size={20}
            color={Colors.primary300}
          />
          <Text style={detailsText}>
            {calculateAge(profileDetails?.dateOfBirth || "")}yrs
          </Text>
        </View>
      </View>
      <View style={detailRowWrapper}>
        <View style={detailRowInnerWrapperLeft}>
          <IconMC name="arrow-up-down" size={20} color={Colors.primary300} />
          <Text style={detailsText}>
            {profileDetails?.height || "Not provided"}cm
          </Text>
        </View>
        <View style={detailRowInnerWrapperRight}>
          <IconSL name="graduation" size={20} color={Colors.primary300} />
          <Text style={detailsText}>
            {profileDetails?.education || "Not provided"}
          </Text>
        </View>
      </View> */}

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
        <View
          style={{
            gap: 10,
          }}
        >
          {relationshipStatus && (
            <View style={detailRowInnerWrapperLeft}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>
                Looking for a {relationshipStatus}
              </Text>
            </View>
          )}

          {Workout && (
            <View style={detailRowInnerWrapperLeft}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>
                Workout,{" "}
                {Workout === "No, Never"
                  ? "never"
                  : Workout === "Yes, often"
                    ? "often"
                    : Workout === "Yes, sometimes"
                      ? "sometimes"
                      : Workout === "Rarely"
                        ? "rarely"
                        : Workout}
              </Text>
            </View>
          )}

          {bodyShape && (
            <View style={detailRowInnerWrapperLeft}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>{bodyShape} body shape</Text>
            </View>
          )}

          {drink && (
            <View style={detailRowInnerWrapperLeft}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>
                {drink === "Socially" ? "Drink Socially" : "No Drinking habit"}
              </Text>
            </View>
          )}

          {smoke && (
            <View style={detailRowInnerWrapperLeft}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>Smoke, {smoke}</Text>
            </View>
          )}

          {casual && (
            <View style={detailRowInnerWrapperLeft}>
              <IconMC
                name="palette-swatch-outline"
                size={20}
                color={Colors.primary300}
              />
              <Text style={detailsText}>Looking for {casual}</Text>
            </View>
          )}

          {/* <View style={detailRowWrapper}>
            <View style={{ flexDirection: "row" }}>
             
            </View>
          </View> */}

          {isInProfileDetailsPage &&
          profileData[0]?.horoscopePref !== "IDontBelieveInHoroscopes" ? (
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
                  {profileDetails?.bio || "No bio available"}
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
