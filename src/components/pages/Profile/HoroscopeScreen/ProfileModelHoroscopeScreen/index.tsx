import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useCallback, useState } from "react";
import {
  useFocusEffect,
  useNavigation,
} from "@react-navigation/native";

import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../../globalStyles";
import { GET_GENERATED_HOROSCOPE } from "../../../../../graphQl/HoroscopeQueries/generateHoroscope";
import {
  GenerateHoroscopeDataType,
  MainProfileType,
} from "../../../../../dataTypes";
import { SvgXml } from "react-native-svg";
import styles from "./styles";
import { getProfileData } from "../../../../../services/ProfileServices/ProfileService";
import useGqlMutation from "../../../../../graphQl/useGqlMutations";
import IconF from "react-native-vector-icons/Feather";
import { useGlobalContext } from "../../../../../context/globalStore";

const ProfileModelHoroscopeScreen: FC = () => {
  const { profileData } = useGlobalContext();
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.ProfileModelHoroscopeScreen>["navigation"]
    >();

  const [result, setResult] = useState<GenerateHoroscopeDataType | null>();

  const [horoscope, { loading, data, error, reset }] = useGqlMutation(
    GET_GENERATED_HOROSCOPE
  );

  const fetchProfileData = useCallback(async () => {
    try {
      const res = await horoscope({
        variables: {
          latitude: profileData?.latitude?.toString(),
          longitude: profileData?.longitude?.toString(),
          birthDateTime: profileData?.dateOfBirth,
          birthPlace: profileData?.birthPlace,
        },
      });
      
      if (res?.data?.generateHoroscope?.data) {
        setResult(res.data.generateHoroscope.data);
      }
    } catch (err) {
      console.error("Error fetching horoscope data:", err);
      setResult(null);
    }
  }, [profileData, horoscope]);

  useFocusEffect(
    useCallback(() => {
      fetchProfileData();
      
      return () => {
        // Clean up if needed when screen loses focus
      };
    }, [fetchProfileData])
  );

  const ConvertSvgToImage = ({ svgString }: { svgString: string }) => {
    return (
      <View style={{ backgroundColor: "white", padding: 5 }}>
        <SvgXml
          xml={svgString}
          width={Dimensions.get("window").width - 90}
          height={270}
        />
      </View>
    );
  };

  const goBack = async () => {
    navigation.goBack();
  };
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    skipText,
    horoscopeDetailsContainer,
    subHeading,
    detailRowContainer,
    detailRow,
    rowValue,
    rowTitle,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ paddingBottom: 20, flexDirection: "row" }}>
          <TouchableOpacity
            style={{ flexDirection: "row", flex: 1, paddingTop: 0 }}
            onPress={goBack}
          >
            <IconF
              style={{ alignSelf: "center", paddingTop: 0 }}
              name={"chevron-left"}
              size={20}
              color={Colors.primary600}
            />
            <Text
              style={{
                fontFamily: FontFamily.interRegular,
                fontSize: FontSize.sizeSmall,
                color: Colors.primary600,
                fontWeight: "300",
                lineHeight: LineHeight.lineHeightSmall,
                paddingTop: 0,
                textDecorationLine: "underline",
                alignSelf: "center",
              }}
            >
              Back
            </Text>
          </TouchableOpacity>
        </View>
        {!result ? (
          result === null ? (
            <View style={horoscopeDetailsContainer}>
              <Text style={heading}>
                Sorry, unable to fetch horoscope data. Please try again later.
              </Text>
            </View>
          ) : (
            <ActivityIndicator
              style={{ alignSelf: "center", justifyContent: "center", flex: 8 }}
              size="large"
              color={Colors.primary1000}
            />
          )
        ) : (
          <View style={horoscopeDetailsContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={headingWrapper}>
                <Text style={heading}>Here is your Horoscope!</Text>
              </View>
              <View style={{ paddingTop: 10 }}>
                <Text style={subHeading}>Birth Details</Text>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Name</Text>
                    <Text style={rowValue}>{result?.firstName}</Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Gender</Text>
                    <Text style={rowValue}>{result?.gender}</Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Birth Date</Text>
                    <Text style={rowValue}>{result?.birthDate}</Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Birth Time</Text>
                    <Text style={rowValue}>{result?.birthTime}</Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Longitude</Text>
                    <Text style={rowValue}>{result?.longitude}</Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Latitude</Text>
                    <Text style={rowValue}>{result?.latitude}</Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Birth Place</Text>
                    <Text style={rowValue}>{result?.birthPlace}</Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Ayan Type</Text>
                    <Text style={rowValue}>{result?.ayanType}</Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Enemy Yoni</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.enemy_yoni}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Planet</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.planet}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Soorya Rasi</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.soorya_rasi.name}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Syllables</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.syllables}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Best Direction</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.best_direction}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Color</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.color}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Nadi</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.nadi}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Animal Sign</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.animal_sign}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Symbol</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.symbol}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Ganam</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.ganam}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Deity</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.deity}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Zodiac</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.zodiac.name}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Birth Stone</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.additional_info.birth_stone}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Soorya Lord</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.soorya_rasi.lord.name}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Chandra Rasi</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.chandra_rasi.name}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Chandra Lord</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.chandra_rasi.lord.name}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Nakshasthra Lord</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.nakshatra.lord.name}
                    </Text>
                  </View>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Nakshasthra Pada</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.nakshatra.pada}
                    </Text>
                  </View>
                </View>

                <View style={detailRowContainer}>
                  <View style={detailRow}>
                    <Text style={rowTitle}>Nakshasthra</Text>
                    <Text style={rowValue}>
                      {result?.birthDetails.nakshatra.name}
                    </Text>
                  </View>
                  <View style={detailRow}></View>
                </View>
              </View>
              <View style={{ paddingTop: 10 }}>
                <Text style={subHeading}>Lagna Chart</Text>
                <ConvertSvgToImage svgString={result?.lagnaChartSVG || ""} />
              </View>
              <View style={{ paddingTop: 10 }}>
                <Text style={subHeading}>Navamasa Chart</Text>
                <ConvertSvgToImage svgString={result?.navamsaChartSVG || ""} />
              </View>

              <View style={{ paddingTop: 10 }}>
                <Text style={subHeading}>Planetary Positions</Text>
                <View style={{ paddingTop: 20, flex: 1 }}>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={rowTitle}>Planets</Text>
                    <Text style={rowTitle}>Position</Text>
                    <Text style={rowTitle}>Degrees</Text>
                    <Text style={rowTitle}>Rasi</Text>
                    <Text style={rowTitle}>Rasi Lord</Text>
                  </View>
                  {result?.planetPositions.planet_position.map((planet) => {
                    return (
                      <View style={{ flexDirection: "row", flex: 1 }}>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {planet.name}
                        </Text>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {planet.position}
                        </Text>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {planet.degree}
                        </Text>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {planet.rasi.name}
                        </Text>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {planet.rasi.lord.name}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
};

export default ProfileModelHoroscopeScreen;
