import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  updateDisplayName,
  updateFirstName,
  updateLastName,
} from "../../../../services/ProfileServices/ProfileService";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import IconF from "react-native-vector-icons/Feather";
import IconI from "react-native-vector-icons/Ionicons";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ProfileProgressBarSection from "../../../ui/molecules/ProfileProgressBarSection";
import { RadioButton } from "react-native-paper";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../helpers/Utils/Utils";
import { useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";

const ProfileNameScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ProfileNameScreen>["navigation"]
    >();

  const toast = useToast();

  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [displayName, setDisplayName] = useState<string>("");
  const [checked, setChecked] = useState("first");
  const [isFirstNameFieldEmpty, setIsFirstNameFieldEmpty] =
    useState<boolean>(false);
  const [isLastNameFieldEmpty, setIsLastNameFieldEmpty] =
    useState<boolean>(false);
  const [isDisplayNameFieldEmpty, setIsDisplayNameFieldEmpty] =
    useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const navigateToGenderSelection = () => {
    updateProfilePercentage(6);
    navigation.navigate(ScreenNames.GenderSelectionScreen);
  };

  const onPressContinue = async () => {
    if (!firstName) {
      setIsFirstNameFieldEmpty(true);
    }
    if (!lastName) {
      setIsLastNameFieldEmpty(true);
    }
    if (!displayName) {
      setIsDisplayNameFieldEmpty(true);
    }
    if (firstName && lastName && displayName) {
      setIsLoading(true);
      await updateFirstName(firstName).then((res) => {
        if (res.data) {
          updateLastName(lastName).then((data) => {
            if (data.data) {
              updateDisplayName(displayName).then((result) => {
                if (result.data) {
                  setIsFirstNameFieldEmpty(false);
                  setIsLastNameFieldEmpty(false);
                  setIsDisplayNameFieldEmpty(false);
                  navigateToGenderSelection();
                  setIsLoading(false);
                } else {
                  toast.show("Display Name Already Taken!", {
                    type: "danger",
                  });
                  console.log(result.error);
                  setIsLoading(false);
                }
              });
            } else {
              setIsLoading(false);
              console.log(data.error);
            }
          });
        } else {
          setIsLoading(false);
          console.log(res.error);
        }
      });
    }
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
    contentIconView,
    nameInputSection,
    displayNameInputSection,
    contentPointsWrapper,
    contentPoint,
    displayNameInput,
    radioButtonWrapper,
    radioButtonItemWrapper,
    radioButtonText,
    existNameWarningSection,
  } = styles();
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
        <View style={{ flex: 0.15 }}>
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
        <View style={{ flex: 0.85, paddingBottom: 60 }}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <KeyboardAwareScrollView>
              <View style={headingWrapper}>
                <Text style={heading}>Awesome Progress!</Text>
                <Text style={subHeading}>
                  Let's personalize your profile to attract great matches.
                </Text>
              </View>
              <View style={nameInputSection}>
                <DTextInput
                  placeholder="First Name"
                  placeholderTextColor={Colors.primary600}
                  value={firstName}
                  onChangeText={(text) => {
                    setFirstName(text);
                    setIsFirstNameFieldEmpty(false);
                  }}
                  textContentType="name"
                  isFieldEmpty={isFirstNameFieldEmpty}
                />
                <DTextInput
                  placeholder="Last Name"
                  placeholderTextColor={Colors.primary600}
                  value={lastName}
                  onChangeText={(text) => {
                    setLastName(text);
                    setIsLastNameFieldEmpty(false);
                  }}
                  textContentType="name"
                  isFieldEmpty={isLastNameFieldEmpty}
                />
              </View>
              <View style={displayNameInputSection}>
                <Text style={subHeading}>Set your Display Name</Text>
                <View style={contentPointsWrapper}>
                  <View style={contentPoint}>
                    <IconF
                      style={contentIconView}
                      name={"check"}
                      size={18}
                      color={Colors.secondary000}
                    />
                    <Text style={contentText}>
                      Take control of your privacy with a custom name.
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
                      Build trust with a genuine display name that reflects you!
                    </Text>
                  </View>
                </View>
                <View style={displayNameInput}>
                  <DTextInput
                    placeholder="Display Name"
                    placeholderTextColor={Colors.primary600}
                    value={displayName}
                    onChangeText={(text) => {
                      setDisplayName(text);
                      setIsDisplayNameFieldEmpty(false);
                    }}
                    textContentType="name"
                    isFieldEmpty={isDisplayNameFieldEmpty}
                  />
                </View>
              </View>
              {displayName && displayName === "Arjoon" ? (
                <View style={existNameWarningSection}>
                  <View style={contentPoint}>
                    <IconI
                      style={contentIconView}
                      name={"warning-outline"}
                      size={18}
                      color={Colors.secondary300}
                    />
                    <Text style={contentText}>
                      Sorry, that name's taken. Please try another or choose
                      from suggestions below.
                    </Text>
                  </View>
                  <View style={radioButtonWrapper}>
                    <View style={radioButtonItemWrapper}>
                      <RadioButton.Android
                        value="userName1"
                        status={
                          checked === "userName1" ? "checked" : "unchecked"
                        }
                        onPress={() => setChecked("userName1")}
                        color={Colors.primary300}
                        uncheckedColor={Colors.primary600}
                      />
                      <Text style={radioButtonText}>User Name 1</Text>
                    </View>
                    <View style={radioButtonItemWrapper}>
                      <RadioButton.Android
                        value="userName2"
                        status={
                          checked === "userName2" ? "checked" : "unchecked"
                        }
                        onPress={() => setChecked("userName2")}
                        color={Colors.primary300}
                        uncheckedColor={Colors.primary600}
                      />
                      <Text style={radioButtonText}>User Name 2</Text>
                    </View>
                    <View style={radioButtonItemWrapper}>
                      <RadioButton.Android
                        value="userName3"
                        status={
                          checked === "userName3" ? "checked" : "unchecked"
                        }
                        onPress={() => setChecked("userName3")}
                        color={Colors.primary300}
                        uncheckedColor={Colors.primary600}
                      />
                      <Text style={radioButtonText}>User Name 3</Text>
                    </View>
                  </View>
                </View>
              ) : null}
            </KeyboardAwareScrollView>
          </ScrollView>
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
              title="Continue"
              onPress={onPressContinue}
              isPrimary
              isLoading={isLoading}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default ProfileNameScreen;
