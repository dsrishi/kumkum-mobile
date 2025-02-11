import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";
import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import { GET_GENERATED_HOROSCOPE } from "../../../../../graphQl/HoroscopeQueries/generateHoroscope";
import { GenerateHoroscopeDataType } from "../../../../../dataTypes";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import { SvgXml } from "react-native-svg";
import styles from "./styles";
import {
  updateBirthPlace,
  updateProfilePercentageValue,
} from "../../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../../helpers/Utils/Utils";
import useGqlMutation from "../../../../../graphQl/useGqlMutations";
import { useGlobalContext } from "../../../../../context/globalStore";
import { profilePercentage } from "../../../../../utils/profilePercentage";

const HoroscopeScreen: FC = () => {
  const { setSkipStep, skipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.HoroscopeScreen>["navigation"]
    >();
  const navigateToHeightScreen = () => {
    navigation.navigate(ScreenNames.SelectHeightScreen);
  };

  const [result, setResult] = useState<GenerateHoroscopeDataType>();

  const route =
    useRoute<CreateProfileScreenProps<ScreenNames.HoroscopeScreen>["route"]>();

  const { coordinates, birthDateAndTime, location } = route.params || {};

  const [horoscope, { loading, data, error, reset }] = useGqlMutation(
    GET_GENERATED_HOROSCOPE
  );

  useEffect(() => {
    const fetchHoroscope = async () => {
      try {
        if (!loading && !error) {
          await horoscope({
            variables: {
              latitude: coordinates?.lat?.toString(),
              longitude: coordinates?.lng?.toString(),
              birthDateTime: birthDateAndTime,
              birthPlace: location,
            },
          }).then((res) => {
            setResult(res.data.generateHoroscope.data);
          });
        }
      } catch (e) {
        console.error("Error fetching horoscope:", e);
      }
    };

    fetchHoroscope();
  }, []);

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

  const onClickNext = async () => {
    await updateBirthPlace(location || "").then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setSkipStep(false);
        // updateProfilePercentage(4);
        navigateToHeightScreen();
      }
    });
  };

  const goBack = async () => {
    if (!skipStep) {
      await updateProfilePercentageValue(false, 4);
    }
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
        <View style={{ flex: 1 }}>
          <ProfileProgressBarSection progress={1} />
        </View>
        {!result ? (
          <ActivityIndicator
            style={{ alignSelf: "center", justifyContent: "center", flex: 8 }}
            size="large"
            color={Colors.primary1000}
          />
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
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  paddingTop: 20,
                }}
              >
                <View>
                  <DButton title="Next" onPress={onClickNext} isPrimary />
                  <Text style={skipText} onPress={goBack}>
                    Cancel and Go back to Re-enter
                  </Text>
                </View>
              </View>
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
};

export default HoroscopeScreen;
