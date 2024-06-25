import {
  BackHandler,
  Image,
  NativeModules,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";

import { Checkbox } from "react-native-paper";
import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DatePicker from "react-native-date-picker";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import WarningModal from "../../../ui/organisms/WarningModal";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const BirthDayScreen: FC = () => {
  const { ExitApp } = NativeModules;
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.BirthDayScreen>["navigation"]
    >();
  const [contentVisible, setContentVisible] = useState<boolean>(false);
  const [date, setDate] = useState(new Date());
  const [checked, setChecked] = useState<boolean>(false);
  const [warningModalVisible, setWarningModalVisible] =
    useState<boolean>(false);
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
    contentIconView,
    contentPointsWrapper,
    contentPoint,
    contentText,
    datePickerView,
  } = styles();

  //Function for check user is older than 18 years
  const isOlderThan18 = (date: Date): boolean => {
    const today = new Date();
    const birthDate = new Date(date);
    const age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      return age - 1 >= 18;
    }
    return age >= 18;
  };

  //Function for kill app
  //   const leaveApp = () => {
  //     if (Platform.OS === "ios") {
  //       ExitApp.exitApp();
  //     } else {
  //       BackHandler.exitApp();
  //     }
  //   };

  const hideWarningModal = () => {
    setWarningModalVisible(false);
  };

  const onPressNext = () => {
    if (isOlderThan18(date)) {
      navigation.navigate(ScreenNames.ProfilePictureMainScreen);
    } else {
      setWarningModalVisible(true);
    }
  };
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 1 }}>
          <ProfileProgressBarSection />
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
          <Text style={heading}>
            Set your Birthday for a more personalized experience.
          </Text>
          <View style={{ flexDirection: "row", paddingTop: 20 }}>
            <Text style={subHeading}>
              Want to know how we use your birthday?
            </Text>
            <TouchableOpacity
              style={{
                marginLeft: 10,
                paddingHorizontal: 8,
                paddingVertical: 3,
                backgroundColor: Colors.primary400,
                borderRadius: 15,
              }}
              onPress={() => setContentVisible(!contentVisible)}
            >
              <IconF
                style={contentIconView}
                name={contentVisible ? "chevron-up" : "chevron-down"}
                size={18}
                color={"#996368"}
              />
            </TouchableOpacity>
          </View>
          {contentVisible ? (
            <View style={contentPointsWrapper}>
              <View style={contentPoint}>
                <IconF
                  style={contentIconView}
                  name={"check"}
                  size={18}
                  color={Colors.secondary000}
                />
                <Text style={contentText}>
                  Match you with people interested in your age range.
                </Text>
              </View>
              <View style={contentPoint}>
                <IconF
                  style={contentIconView}
                  name={"sun"}
                  size={18}
                  color={Colors.secondary200}
                />
                <Text style={contentText}>
                  Never share your exact birthdate publicly unless you put the
                  tick on.
                </Text>
              </View>
            </View>
          ) : null}
        </View>
        <View
          style={{
            flex: 4,
            paddingTop: 40,
            marginTop: contentVisible ? 80 : 0,
          }}
        >
          <DatePicker
            style={datePickerView}
            mode={"date"}
            theme={"dark"}
            date={date}
            onDateChange={setDate}
          />
          <View style={{ flexDirection: "row" }}>
            <Checkbox.Android
              status={checked ? "checked" : "unchecked"}
              onPress={() => {
                setChecked(!checked);
              }}
              color={Colors.primary600}
              uncheckedColor={Colors.primary300}
            />
            <Text style={contentText}>Ok, Make my birthday public.</Text>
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
          </View>
        </View>
        <WarningModal
          visible={warningModalVisible}
          hideModal={hideWarningModal}
          onPressButton={() => {}}
          title={"Hey there!"}
          descriptionValue={
            "Looks like you're not quite ready to join us yet. Our app is for users 18 and over. How about join the fun when you're 18+?"
          }
          buttonTitle={"Got it, I will leave"}
          skipTextEnabled={true}
          skipTextValue={"Let me fix my age"}
          onPressSkip={hideWarningModal}
        />
      </View>
    </View>
  );
};

export default BirthDayScreen;
