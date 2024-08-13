import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../../globalStyles";
import { CoordinateType } from "../../../../../dataTypes";
import DButton from "../../../../ui/atoms/DButton";
import DTextInput from "../../../../ui/atoms/DTextInput";
import DatePicker from "react-native-date-picker";
import IconF from "react-native-vector-icons/Feather";
import IconI from "react-native-vector-icons/AntDesign";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import { getCoordinates } from "../../../../../helpers/LocationHelper/LocationHelper";
import moment from "moment";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const HoroscopeDetailsScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.HoroscopeDetailsScreen>["navigation"]
    >();
  const [location, setLocation] = useState<string>("");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());

  const navigateToHoroscopeScreen = (
    coordinates: CoordinateType,
    birthDateAndTime: string,
    location: string
  ) => {
    navigation.navigate(ScreenNames.HoroscopeScreen, {
      coordinates,
      birthDateAndTime,
      location,
    });
  };

  const onPressNext = async () => {
    const coordinates: CoordinateType = await getCoordinates(location);
    const birthDateAndTime =
      moment(date).format("YYYY-MM-DD") + "T" + moment(time).format("HH:mm:ss");

    navigateToHoroscopeScreen(coordinates, birthDateAndTime, location);
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    navigationWrapper,
    navigationText,
    iconView,
    contentText,
    skipText,
    inputWrapper,
    infoIcon,
    infoIconView,
    datePickerView,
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
          <TouchableOpacity
            style={navigationWrapper}
            onPress={() => navigation.goBack()}
          >
            <IconF
              style={iconView}
              name={"chevron-left"}
              size={20}
              color={Colors.primary600}
            />
            <Text style={navigationText}>Back</Text>
          </TouchableOpacity>
        </View>
        <View style={headingWrapper}>
          <Text style={heading}>Great Choice!</Text>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <Text>⭐️</Text>
            <Text style={contentText}>
              You're in luck! You can enjoy 2 Free horoscope matches as a free
              user.
            </Text>
          </View>
        </View>
        <View style={{ flex: 5, paddingTop: 20 }}>
          <View style={{ flex: 2 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={subHeading}>Birth Location</Text>
              <View style={infoIconView}>
                <IconI
                  name="info"
                  style={infoIcon}
                  size={16}
                  color={Colors.primary1000}
                />
              </View>
            </View>
            <View style={inputWrapper}>
              <DTextInput
                placeholder="Enter your birth location"
                placeholderTextColor={Colors.primary600}
                onChangeText={(text) => setLocation(text)}
              />
            </View>
          </View>
          <View style={{ flex: 2 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={subHeading}>Birth Date</Text>
              <View style={infoIconView}>
                <IconI
                  name="info"
                  style={infoIcon}
                  size={16}
                  color={Colors.primary1000}
                />
              </View>
            </View>
            <View>
              <DatePicker
                style={datePickerView}
                mode={"date"}
                theme={"dark"}
                date={date}
                onDateChange={setDate}
              />
            </View>
          </View>
          <View style={{ flex: 5, paddingTop: 40 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={subHeading}>Birth Time</Text>
              <View style={infoIconView}>
                <IconI
                  name="info"
                  style={infoIcon}
                  size={16}
                  color={Colors.primary1000}
                />
              </View>
            </View>
            <View>
              <DatePicker
                style={datePickerView}
                mode={"time"}
                theme={"dark"}
                date={date}
                onDateChange={setTime}
                is24hourSource={"locale"}
              />
            </View>
          </View>
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <DButton title="Next" onPress={onPressNext} isPrimary />
            <Text style={skipText} onPress={() => {}}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default HoroscopeDetailsScreen;
