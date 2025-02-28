import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";
import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import {
  GenerateMatchHoroscopeDataType,
  HoroscopePersonDetailsType,
} from "../../../dataTypes";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Colors } from "../../../../globalStyles";
import DButton from "../../ui/atoms/DButton";
import { GET_GENERATED_MATCH_HOROSCOPE } from "../../../graphQl/HoroscopeQueries/generateMatchHoroscope";
import IconA from "react-native-vector-icons/AntDesign";
import IconF from "react-native-vector-icons/Feather";
import { SvgXml } from "react-native-svg";
import moment from "moment";
import styles from "./styles";
import useGqlMutation from "../../../graphQl/useGqlMutations";
import { formatDate, getAge } from "../../../utils/ageAndDOB";

const ProfileHoroscopeScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ProfileHoroscopeScreen>["navigation"]
    >();

  const route =
    useRoute<
      BottomNavigationScreenProps<ScreenNames.ProfileHoroscopeScreen>["route"]
    >();

  const { boyDetails, girlDetails } = route.params as {
    boyDetails: HoroscopePersonDetailsType;
    girlDetails: HoroscopePersonDetailsType;
  };

  const [result, setResult] = useState<GenerateMatchHoroscopeDataType>();

  const [matchHoroscope, { loading, data, error, reset }] = useGqlMutation(
    GET_GENERATED_MATCH_HOROSCOPE
  );

  useEffect(() => {
    const fetchHoroscope = async () => {
      try {
        if (!loading && !error) {
          await matchHoroscope({
            variables: {
              boyDetails: boyDetails,
              girlDetails: girlDetails,
            },
          }).then((res) => {
            setResult(res.data.generateMatchedHoroscope.data);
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

  const getTodayDate = (): string => {
    const today = moment().format("DD/MM/YYYY");

    return today;
  };

  const getCalculatedTotalMatchPercentage = (): number => {
    const totalPoints = result?.horoscopeMatch.total_points || 0;
    const maximumPoints = result?.horoscopeMatch.maximum_points || 0;

    return (totalPoints / maximumPoints) * 100;
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    horoscopeDetailsContainer,
    subHeading,
    rowValue,
    rowTitle,
    totalMatchPercentage,
    whiteDivider,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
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
                <Text style={heading}>
                  Here is your Marriage Compatibility Report!
                </Text>
              </View>
              <View style={{ paddingTop: 10 }}>
                <Text style={subHeading}>
                  {result?.commonDetails.girlGender}
                </Text>
                <ConvertSvgToImage svgString={result?.girlSVG || ""} />
              </View>
              <View style={{ paddingTop: 10 }}>
                <Text style={subHeading}>
                  {result?.commonDetails.boyGender}
                </Text>
                <ConvertSvgToImage svgString={result?.boySVG || ""} />
              </View>

              <View style={{ paddingTop: 10 }}>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={rowTitle}></Text>
                    <Text style={rowTitle}>
                      {result?.commonDetails.girlGender}
                    </Text>
                    <Text style={rowTitle}>
                      {result?.commonDetails.boyGender}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={[rowValue, { paddingTop: 5 }]}>Today</Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {getTodayDate()}
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {getTodayDate()}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      Date of Birth
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {/* {result?.commonDetails.girlBirthDate} */}
                      {formatDate(result?.commonDetails.girlBirthDate)}
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {formatDate(result?.commonDetails.boyBirthDate)}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={[rowValue, { paddingTop: 5 }]}>Age</Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {/* {result?.commonDetails.girlAge} */}
                      {getAge(result?.commonDetails.girlBirthDate)}
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {/* {result?.commonDetails.boyAge} */}
                      {getAge(result?.commonDetails.boyBirthDate)}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={[rowValue, { paddingTop: 5 }]}>Nakshatra</Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.girl_info.nakshatra.name}
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.boy_info.nakshatra.name}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={[rowValue, { paddingTop: 5 }]}>Lord</Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.girl_info.nakshatra.lord.name}
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.boy_info.nakshatra.lord.name}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={[rowValue, { paddingTop: 5 }]}>Pada</Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.girl_info.nakshatra.pada}
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.boy_info.nakshatra.pada}
                    </Text>
                  </View>
                  <View style={whiteDivider}></View>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={[rowValue, { paddingTop: 5 }]}>Rasi</Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.girl_info.rasi.name}
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.boy_info.rasi.name}
                    </Text>
                  </View>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={[rowValue, { paddingTop: 5 }]}>Lord</Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.girl_info.rasi.lord.name}
                    </Text>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {result?.horoscopeMatch.boy_info.rasi.lord.name}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={whiteDivider}></View>

              <View style={{ paddingTop: 20 }}>
                <Text style={subHeading}>Matching</Text>
                <View style={{ paddingTop: 10, flex: 1 }}>
                  <View style={{ flexDirection: "row", flex: 1 }}>
                    <Text style={rowTitle}>Porutham</Text>
                    <Text style={rowTitle}>Has Porutham</Text>
                    <Text style={rowTitle}>Porutham Status</Text>
                    <Text style={rowTitle}>Points</Text>
                  </View>
                  {result?.horoscopeMatch.matches.map((match) => {
                    return (
                      <View style={{ flexDirection: "row", flex: 1 }}>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {match.name}
                        </Text>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {match.has_porutham ? "Yes" : "No"}
                        </Text>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {match.porutham_status}
                        </Text>
                        <Text style={[rowValue, { paddingTop: 5 }]}>
                          {match.points}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>
              <View style={{ flex: 1, flexDirection: "row", paddingTop: 10 }}>
                <View style={{ flex: 0.6 }}>
                  <Text style={rowTitle}>Total of Visi Porondam</Text>
                </View>
                <View style={{ flex: 0.2 }}>
                  <Text style={rowTitle}>
                    {result?.horoscopeMatch.maximum_points}
                  </Text>
                </View>
                <View style={{ flex: 0.2 }}>
                  <Text style={rowTitle}>
                    {result?.horoscopeMatch.total_points}
                  </Text>
                </View>
              </View>
              <View style={{ paddingVertical: 5 }}>
                <Text style={rowValue}>
                  Based on your input, the male and female has{" "}
                  {result?.horoscopeMatch.total_points}/
                  {result?.horoscopeMatch.maximum_points} poruthams and your
                  marriage compatibility is Uthama.
                </Text>
              </View>
              <View style={whiteDivider}></View>
              {result?.horoscopeMatch.matches.map((match) => {
                return (
                  <View style={{ paddingVertical: 10 }}>
                    <View
                      style={{
                        flexDirection: "row",
                      }}
                    >
                      <View style={{ flex: 0.45 }}>
                        <Text style={rowTitle}>{match.name}</Text>
                      </View>
                      <View style={{ flex: 0.55 }}>
                        {match.has_porutham ? (
                          <IconF
                            name={"check"}
                            size={15}
                            color={Colors.secondary000}
                          />
                        ) : (
                          <IconA
                            name={"close"}
                            size={15}
                            color={Colors.secondary300}
                          />
                        )}
                      </View>
                    </View>
                    <Text style={[rowValue, { paddingTop: 5 }]}>
                      {match.description}
                    </Text>
                  </View>
                );
              })}
              <View>
                <Text style={totalMatchPercentage}>
                  Total Match - {getCalculatedTotalMatchPercentage()}%
                </Text>
              </View>
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  paddingVertical: 20,
                }}
              >
                <View>
                  <DButton
                    title="Okay, Got it."
                    onPress={() => {
                      navigation.goBack();
                    }}
                    isPrimary
                  />
                </View>
              </View>
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
};

export default ProfileHoroscopeScreen;
