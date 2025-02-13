import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useCallback, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Checkbox } from "react-native-paper";
import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DatePicker from "react-native-date-picker";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import WarningModal from "../../../ui/organisms/WarningModal";
import moment from "moment";
import styles from "./styles";
import {
  updateBirthDate,
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../services/ProfileServices/ProfileService";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Screens } from "../../../../dataTypes";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { profilePercentage } from "../../../../utils/profilePercentage";

const BirthDayScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.BirthDayScreen>["navigation"]
    >();

  const [contentVisible, setContentVisible] = useState<boolean>(false);
  const [date, setDate] = useState(new Date());
  const [checked, setChecked] = useState<boolean>(false);
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);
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
    warningText,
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

  const fetchDOBFromGooglePeopleAPI = async (accessToken: string) => {
    try {
      const response = await fetch(
        "https://people.googleapis.com/v1/people/me?personFields=birthdays",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const data = await response.json();

      if (data.birthdays && data.birthdays.length > 0) {
        const dob = data.birthdays[0].date; // Extract the date object
        return `${dob.month}/${dob.day}/${dob.year}`;
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  };

  useFocusEffect(
    useCallback(() => {
      console.log("Fetching DOB from Google People API");
      AsyncStorage.getItem("access_token").then(async (accessToken) => {
        if (accessToken) {
          console.log("Access Token", accessToken);
          const dob = await fetchDOBFromGooglePeopleAPI(accessToken);
          if (dob) {
            console.log("DOB", dob);
            setDate(new Date(dob));
          }
        }
      });
    }, [])
  );

  const hideWarningModal = () => {
    setWarningModalVisible(false);
  };

  const onPressNext = async () => {
    setButtonLoading(true);
    try {
      const birthdate: string = moment(date).format("YYYY-MM-DD HH:mm:ss");
      if (isOlderThan18(date)) {
        const res = await updateBirthDate(birthdate);
        if (res.data) {
          // updateProfilePercentage(5);
          await updateSignUp(Screens.ProfilePictureMainScreen);
          navigation.navigate(ScreenNames.ProfilePictureMainScreen);
        } else {
          console.log(res.error);
        }
      } else {
        setWarningModalVisible(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setButtonLoading(false);
    }
  };

  const goBack = async () => {
    await updateProfilePercentageValue(false, 3);
    await updateSignUp(Screens.GenderPreferenceScreen);
    navigation.goBack();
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
          <View style={contentPoint}>
            <Text style={warningText}>!!</Text>
            <Text style={contentText}>
              Please ensure your birthday is correct as it cannot be changed
              later.
            </Text>
          </View>
        </View>
        <View
          style={{
            flex: 4,
            paddingTop: 70,
            marginTop: contentVisible ? 100 : 0,
          }}
        >
          <DatePicker
            style={datePickerView}
            mode={"date"}
            theme={"dark"}
            date={date}
            onDateChange={setDate}
            maximumDate={new Date()}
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
            <DButton
              title="Next"
              onPress={onPressNext}
              isPrimary
              isLoading={buttonLoading}
              isDisabled={buttonLoading}
            />
          </View>
        </View>
        <WarningModal
          visible={warningModalVisible}
          hideModal={hideWarningModal}
          onPressButton={() => {}}
          title={"Hey there!"}
          descriptionValue={
            "Our community is for users 18 and over.  If your birthday is correct, you can try joining us again when you reach 18."
          }
          descriptionValue2="Do you think you might have entered your birthday incorrectly?  If so, our support team can help!"
          buttonTitle={"Contact Support"}
          onPressSkip={hideWarningModal}
        />
      </View>
    </View>
  );
};

export default BirthDayScreen;
