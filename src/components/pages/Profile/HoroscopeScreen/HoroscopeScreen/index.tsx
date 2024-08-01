import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { Dimensions, Image, ScrollView, Text, View } from "react-native";
import { FC, useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import DButton from "../../../../ui/atoms/DButton";
import { GET_GENERATED_HOROSCOPE } from "../../../../../graphQl/HoroscopeQueries/generateHoroscope";
import { GenerateHoroscopeDataType } from "../../../../../dataTypes";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import { SvgXml } from "react-native-svg";
import styles from "./styles";
import useGqlMutation from "../../../../../graphQl/useGqlMutations";

const HoroscopeScreen: FC = () => {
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
      <SvgXml
        xml={svgString}
        width={Dimensions.get("window").width - 90}
        height={270}
      />
    );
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
                  <Text style={rowTitle}>Sex</Text>
                  <Text style={rowValue}>{result?.gender}</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Date</Text>
                  <Text style={rowValue}>{result?.birthDate}</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Day</Text>
                  <Text style={rowValue}>Monday</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Birth Time</Text>
                  <Text style={rowValue}>{result?.birthTime}</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>SID</Text>
                  <Text style={rowValue}>11.07.58</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Julian Day</Text>
                  <Text style={rowValue}>2433088</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Ayan Type</Text>
                  <Text style={rowValue}>Lahiri</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Ayan</Text>
                  <Text style={rowValue}>023-09-03</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Birth Place</Text>
                  <Text style={rowValue}>{result?.birthPlace}</Text>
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
                  <Text style={rowTitle}>Asc Lord</Text>
                  <Text style={rowValue}>MAR</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Asc</Text>
                  <Text style={rowValue}>Scorpion</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Yoga</Text>
                  <Text style={rowValue}>Sobhana</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Tithi</Text>
                  <Text style={rowValue}>Dasami</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Sunset</Text>
                  <Text style={rowValue}>18.23.24</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Sunrise</Text>
                  <Text style={rowValue}>05.55.12</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Bal.Dasa</Text>
                  <Text style={rowValue}>Mer 3Y8M7D</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Karan</Text>
                  <Text style={rowValue}>Vanij</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Star Lord</Text>
                  <Text style={rowValue}>MER</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Star-Pada</Text>
                  <Text style={rowValue}>Revati-4</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>Rasi Lord</Text>
                  <Text style={rowValue}>JUP</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>Rasi</Text>
                  <Text style={rowValue}>Pisces</Text>
                </View>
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
              <Text style={subHeading}>
                RAH - 18 Years | 28/02/2003-28/02/2021
              </Text>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>RAH</Text>
                  <Text style={rowValue}>10/11/05</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>VEN</Text>
                  <Text style={rowValue}>16/09/17</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>JUP</Text>
                  <Text style={rowValue}>04/04/08</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>SUN</Text>
                  <Text style={rowValue}>10/08/18</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>SAT</Text>
                  <Text style={rowValue}>10/02/11</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>MON</Text>
                  <Text style={rowValue}>10/02/20</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>MER</Text>
                  <Text style={rowValue}>20/08/13</Text>
                </View>
                <View style={detailRow}>
                  <Text style={rowTitle}>MAR</Text>
                  <Text style={rowValue}>20/02/21</Text>
                </View>
              </View>

              <View style={detailRowContainer}>
                <View style={detailRow}>
                  <Text style={rowTitle}>KET</Text>
                  <Text style={rowValue}>16/09/14</Text>
                </View>
                <View style={detailRow}></View>
              </View>
            </View>

            <View style={{ paddingTop: 10 }}>
              <Text style={subHeading}>Planetary Positions</Text>
              <View style={{ paddingTop: 20, flex: 1 }}>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={rowTitle}>Planets</Text>
                  <Text style={rowTitle}>Sign</Text>
                  <Text style={rowTitle}>Latitude</Text>
                  <Text style={rowTitle}>Nakshatra</Text>
                  <Text style={rowTitle}>Pada</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>ASC</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Scorpion</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>22-33-54</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Jyeshtha</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>2</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Sun</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Gemini</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>05-39-50</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Miyashira</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>4</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Moon</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Pisces</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>27-06-29</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Revathi</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>4</Text>
                </View>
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
                <DButton
                  title="Next"
                  onPress={navigateToHeightScreen}
                  isPrimary
                />
                <Text
                  style={skipText}
                  onPress={() => {
                    navigation.goBack();
                  }}
                >
                  Cancel and Go back to Re-enter
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default HoroscopeScreen;
