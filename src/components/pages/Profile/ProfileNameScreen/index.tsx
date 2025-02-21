import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { FC, useCallback, useEffect, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  updateDisplayName,
  updateFirstName,
  updateLastName,
  updateProfilePercentageValue,
  updateSignUp,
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
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";
import useGqlQuery from "../../../../graphQl/useGqlQuery";
import { getSuggestUserNameQuery } from "../../../../graphQl/DisplayName/suggestUserName";
import { useGlobalContext } from "../../../../context/globalStore";
import { Screens } from "../../../../dataTypes";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { profilePercentage } from "../../../../utils/profilePercentage";
import { validateInputs } from "../../../../utils/wordcheck";

const ProfileNameScreen: FC = () => {
  const { skipStep, setSkipStep } = useGlobalContext();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ProfileNameScreen>["navigation"]
    >();

  const toast = useToast();

  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [displayName, setDisplayName] = useState<string>("");
  const [isFirstNameFieldEmpty, setIsFirstNameFieldEmpty] =
    useState<boolean>(false);
  const [isLastNameFieldEmpty, setIsLastNameFieldEmpty] =
    useState<boolean>(false);
  const [isDisplayNameFieldEmpty, setIsDisplayNameFieldEmpty] =
    useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isUse, CanUse] = useState<boolean>(true);

  const {
    data: result,
    loading,
    refetch,
    error,
  } = useGqlQuery(getSuggestUserNameQuery(displayName));

  useEffect(() => {
    if (!result?.suggestUserName?.data?.canUse) {
      CanUse(false);
      setSuggestions(result ? result?.suggestUserName?.data?.suggestions : []);
    } else {
      CanUse(true);
      setSuggestions([]);
    }
  }, [JSON.stringify(result?.suggestUserName?.data)]);

  const googleFetch = async () => {
    const firstName = await AsyncStorage.getItem("google_first_name");
    const lastName = await AsyncStorage.getItem("google_last_name");

    if (firstName && lastName) {
      setFirstName(firstName);
      setLastName(lastName);
    }
  };

  useFocusEffect(
    useCallback(() => {
      googleFetch();
    }, [])
  );

  useEffect(() => {
    if (!displayName && displayName?.length < 0) {
      setIsDisplayNameFieldEmpty(true);
    } else {
      setIsDisplayNameFieldEmpty(false);
    }
  }, [displayName]);

  const navigateToGenderSelection = async () => {
    setSkipStep(false);
    await updateSignUp(Screens.GenderSelectionScreen);

    // updateProfilePercentage(6);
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
      const validate = validateInputs(
        [firstName, lastName, displayName],
        toast
      );

      if (!validate) {
        setIsLoading(false);
        return;
      }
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

  const goBack = async () => {
    if (!skipStep) {
      await updateProfilePercentageValue(false, 5);
    }
    await updateSignUp(Screens.ShareLocationScreen);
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
        <View style={{ flex: 0.15 }}>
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
              {!isUse && suggestions?.length > 0 && (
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
                        value={suggestions[0]}
                        status={
                          displayName === suggestions[0]
                            ? "checked"
                            : "unchecked"
                        }
                        onPress={() => setDisplayName(suggestions[0])}
                        color={Colors.primary300}
                        uncheckedColor={Colors.primary600}
                      />
                      <Text style={radioButtonText}>{suggestions[0]}</Text>
                    </View>
                    <View style={radioButtonItemWrapper}>
                      <RadioButton.Android
                        value={suggestions[1]}
                        status={
                          displayName === suggestions[1]
                            ? "checked"
                            : "unchecked"
                        }
                        onPress={() => setDisplayName(suggestions[1])}
                        color={Colors.primary300}
                        uncheckedColor={Colors.primary600}
                      />
                      <Text style={radioButtonText}>{suggestions[1]}</Text>
                    </View>
                    <View style={radioButtonItemWrapper}>
                      <RadioButton.Android
                        value={suggestions[2]}
                        status={
                          displayName === suggestions[2]
                            ? "checked"
                            : "unchecked"
                        }
                        onPress={() => setDisplayName(suggestions[2])}
                        color={Colors.primary300}
                        uncheckedColor={Colors.primary600}
                      />
                      <Text style={radioButtonText}>{suggestions[2]}</Text>
                    </View>
                  </View>
                </View>
              )}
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
