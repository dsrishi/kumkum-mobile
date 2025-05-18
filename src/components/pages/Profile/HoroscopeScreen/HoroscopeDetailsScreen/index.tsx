import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../../globalStyles";
import {
  CoordinateType,
  GooglePlaceDetail,
  Screens,
} from "../../../../../dataTypes";
import DButton from "../../../../ui/atoms/DButton";
import DTextInput from "../../../../ui/atoms/DTextInput";
import DatePicker from "react-native-date-picker";
import IconF from "react-native-vector-icons/Feather";
import IconI from "react-native-vector-icons/AntDesign";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import { getCoordinates } from "../../../../../helpers/LocationHelper/LocationHelper";
import {
  getUserBirthDate,
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../../services/ProfileServices/ProfileService";
import moment from "moment";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";
import { useGlobalContext } from "../../../../../context/globalStore";
import { profilePercentage } from "../../../../../utils/profilePercentage";
import { ScrollView } from "react-native-gesture-handler";
import dayjs from "dayjs";

const HoroscopeDetailsScreen: FC = () => {
  const { setSkipStep, skipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.HoroscopeDetailsScreen>["navigation"]
    >();

  const toast = useToast();
  // const [location, setLocation] = useState<string>("");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<GooglePlaceDetail | null>(
    null
  );
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

  const onChangeTime = (date: Date) => {
    const formattedTime = date.toISOString()?.split("T")[1].split(".")[0];
    setTime(formattedTime);
  };

  useEffect(() => {
    getUserBirthDate().then((birthDate) => {
      if (birthDate.data) {
        const userBirthDate = birthDate.data[0]?.dateOfBirth;
        setDate(new Date(userBirthDate));
      }
    });
  }, []);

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
    if (
      selectedPlace &&
      selectedPlace?.lat &&
      selectedPlace?.lng &&
      date &&
      time
    ) {
      try {
        setButtonLoading(true);
        const coordinates: CoordinateType =
          selectedPlace?.lat && selectedPlace?.lng
            ? { lat: selectedPlace.lat, lng: selectedPlace.lng }
            : { lat: null, lng: null };
        const birthDateAndTime =
          moment(date).format("YYYY-MM-DD") +
          "T" +
          time;
        setSkipStep(false);

        await updateSignUp(Screens.HoroscopeMainScreen);
        navigateToHoroscopeScreen(
          coordinates,
          birthDateAndTime,
          selectedPlace?.name || ""
        );
      } catch (error) {
        toast.show("Something went wrong!", {
          type: "error",
        });
      } finally {
        setButtonLoading(false);
      }
    } else {
      toast.show("Missing Details!", {
        type: "warning",
      });
    }
  };

  const skipToHightScreen = async () => {
    setSkipStep(true);
    await updateSignUp(Screens.HoroscopeMainScreen);
    navigation.navigate(ScreenNames.SelectHeightScreen);
  };

  const goBack = async () => {
    if (!skipStep) {
      await updateProfilePercentageValue(false, 4);
    }
    await updateSignUp(Screens.PreferedReligionScreen);
    navigation.goBack();
  };

  // const handleLocationSelect = (data: GooglePlaceData,
  //   details: GooglePlaceDetail | null) => {
  //   if (details) {
  //     console.log('google map data : ', data);
  //     console.log('google map details : ', details);
  //   }
  // };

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
    dateText,
  } = styles();
  return (
    <ImageBackground
      source={require("../../../../../assets/splash_gradient.png")}
      style={container}
    >
      <KeyboardAwareScrollView>
        <View style={{ flexDirection: "column", gap: 10 }}>
          <View>
            <ProfileProgressBarSection progress={1} />
            <TouchableOpacity style={navigationWrapper} onPress={goBack}>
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
        </View>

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
              // onChangeText={(text) => setLocation(text)}
              googleAutocomplete={true}
              setSelectedPlace={setSelectedPlace}
              // handleLocationSelect={handleLocationSelect}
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
          <View style={{ marginTop: 15 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                padding: 6,
                backgroundColor: Colors.primary200,
                borderRadius: 8,
                width: "100%",
                gap: 30,
              }}
            >
              <View>
                <Text style={dateText}>{moment(date).format("DD")}</Text>
              </View>
              <View>
                <Text style={dateText}>{moment(date).format("MMMM")}</Text>
              </View>
              <View>
                <Text style={dateText}>{moment(date).format("YYYY")}</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={{ flex: 5, paddingTop: 20 }}>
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
              date={dayjs(date).toDate()}
              onDateChange={onChangeTime}
              is24hourSource={"locale"}
              timeZoneOffsetInMinutes={0}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
      <View
        style={{
          // bottom: 0,
          // position: "absolute",
          width: "100%",
          alignSelf: "center",
        }}
      >
        <View>
          <DButton
            title="Next"
            onPress={onPressNext}
            isPrimary
            isDisabled={buttonLoading}
            isLoading={buttonLoading}
          />
          <Text style={skipText} onPress={skipToHightScreen}>
            I'll do this later.
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default HoroscopeDetailsScreen;
