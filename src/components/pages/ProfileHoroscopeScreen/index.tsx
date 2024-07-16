import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { Dimensions, Image, ScrollView, Text, View } from "react-native";

import DButton from "../../ui/atoms/DButton";
import { FC } from "react";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const ProfileHoroscopeScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ProfileHoroscopeScreen>["navigation"]
    >();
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
          source={require("../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={horoscopeDetailsContainer}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={headingWrapper}>
              <Text style={heading}>
                Here is your Marriage Compatibility Report!
              </Text>
            </View>
            <View style={{ paddingTop: 10 }}>
              <Text style={subHeading}>Female</Text>
              <Image
                source={require("../../../assets/lagna-chart.png")}
                style={{
                  width: Dimensions.get("window").width - 90,
                  height: 270,
                }}
                resizeMode="contain"
              />
            </View>
            <View style={{ paddingTop: 10 }}>
              <Text style={subHeading}>Male</Text>
              <Image
                source={require("../../../assets/navamasa-chart.png")}
                style={{
                  width: Dimensions.get("window").width - 90,
                  height: 270,
                }}
                resizeMode="contain"
              />
            </View>

            <View style={{ paddingTop: 10 }}>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={rowTitle}></Text>
                  <Text style={rowTitle}>Female</Text>
                  <Text style={rowTitle}>Male</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Today</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>05/06/2024</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>05/06/2024</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>
                    Date of Birth
                  </Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>18/05/1996</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>25/11/1990</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Age</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>29-01-24</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>34-02-14</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Nekath Pada</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>
                    Punavasa 2 (Guru - 8.6.27)
                  </Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>
                    Punavasa 4 (Guru - 8.6.27)
                  </Text>
                </View>
              </View>
            </View>

            <Text style={[rowValue, { paddingTop: 20 }]}>
              Age Difference - 06 Yrs 06 Months 11 Days
            </Text>

            <View style={{ paddingTop: 20 }}>
              <Text style={subHeading}>Matching</Text>
              <View style={{ paddingTop: 10, flex: 1 }}>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={rowTitle}>Porondam</Text>
                  <Text style={rowTitle}>Female</Text>
                  <Text style={rowTitle}>Male</Text>
                  <Text style={rowTitle}>Shubha</Text>
                  <Text style={rowTitle}>Madya</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Nakshasthra</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Punavasa</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Punavasa</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Gana</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Deva</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Deva</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>0</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>0</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Mahendara</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Punavasa</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Punavasa</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>
                    SthreeDeerga
                  </Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Punavasa</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Punavasa</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Yoni</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Balal</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Balal</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Rashi</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Kanya</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Kataka</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>0</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>0</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>
                    Rashdhipathi
                  </Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Mithuna</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Kataka</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Vashya</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Kanya</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Kataka</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>1</Text>
                </View>
                <View style={{ flexDirection: "row", flex: 1 }}>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Rajju</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Nabhi</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>Nabhi</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>0</Text>
                  <Text style={[rowValue, { paddingTop: 5 }]}>0</Text>
                </View>
              </View>
            </View>
            <View style={{ flex: 1, flexDirection: "row", paddingTop: 20 }}>
              <View style={{ flex: 0.6 }}>
                <Text style={rowTitle}>Total of Visi Porondam</Text>
              </View>
              <View style={{ flex: 0.2 }}>
                <Text style={rowTitle}>9</Text>
              </View>
              <View style={{ flex: 0.2 }}>
                <Text style={rowTitle}>9</Text>
              </View>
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
      </View>
    </View>
  );
};

export default ProfileHoroscopeScreen;
