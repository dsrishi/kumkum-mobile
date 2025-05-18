import { AuthStackScreenProps, ScreenNames } from "../../../navigationTypes";
import {
  Dimensions,
  Image,
  ImageBackground,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FC, useCallback, useRef, useState } from "react";
import {
  checkAuthMethod,
  deleteAccount,
  signOutUser,
} from "../../../services/supabase/SupabaseAuth";

import { Colors } from "../../../../globalStyles";
import IconA from "react-native-vector-icons/AntDesign";
import IconF from "react-native-vector-icons/Feather";
import IconM from "react-native-vector-icons/MaterialIcons";
import WarningModal from "../../ui/organisms/WarningModal";
import styles from "./styles";
import {
  CommonActions,
  useFocusEffect,
  useNavigation,
} from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";
import {
  createOrUpdateSettings,
  getProfileData,
  getProfileSettings,
  updateImageBlur,
} from "../../../services/ProfileServices/ProfileService";
import { useGlobalContext } from "../../../context/globalStore";

const SettingsScreen: FC = () => {
  const { clear, profileData, authorization, setProfileData } =
    useGlobalContext();
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.SettingsScreen>["navigation"]
    >();

    console.log("authorization", authorization);

  const changeEmailLabel =
    authorization?.primaryProvider === 'email' || authorization?.providers?.includes("email")
      ? authorization?.isEmailVerified
        ? "Change Email"
        : "Verify Email"
      : "";

  const changePhoneLabel = authorization?.isPhoneVerified
    ? "Change Phone"
    : "Verify Phone";

  const [isImageBlur, setIsImageBlur] = useState(profileData?.isImageBlur);
  const [isPremium, setIsPremium] = useState(true); //implements when subscription is done
  const [openPremiumModal, setOpenPremiumModal] = useState(false);

  const [matchOnline, setMatchOnline] = useState<boolean>(true);
  const [newMessage, setNewMessage] = useState<boolean>(true);
  const [newProfileView, setNewProfileView] = useState<boolean>(true);
  const [newMatch, setNewMatch] = useState<boolean>(true);
  const [dailySuggestionUpdate, setDailySuggestionUpdate] =
    useState<boolean>(true);
  const [membershipOffer, setMembershipOffer] = useState<boolean>(true);

  const fetchProfileSetting = async () => {
    const { data, error } = await getProfileSettings();
    if (error) {
      console.log("fetch profile settings", error);
    } else {
      if (data.id) {
        setMatchOnline(data.matchOnline);
        setNewMessage(data.newMessage);
        setNewProfileView(data.newProfileView);
        setNewMatch(data.newMatch);
        setDailySuggestionUpdate(data.dailySuggestionUpdate);
        setMembershipOffer(data.membershipOffer);
      }
    }
  };

  const handleNotificationSettings = async (type: string, value: boolean) => {
    const { data, error } = await createOrUpdateSettings(type, value);
    if (error) {
      console.log("Error", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchProfileSetting();
    }, [])
  );

  const handleBlurImage = async (value: boolean) => {
    try {
      const response = await updateImageBlur(value);
      if (response?.error) {
        setIsImageBlur(!value);
        setProfileData({
          ...profileData!,
          isImageBlur: !value,
        });
        toast.show("Cannot update right now, try again later", {
          type: "danger",
        });
        return;
      } else {
        setIsImageBlur(value);
        setProfileData({
          ...profileData!,
          isImageBlur: value,
        });
        toast.show("Change is updated successfully", {
          type: "success",
        });
      }
    } catch (error) {
      console.error("Error updating image blur setting:", error);
      setIsImageBlur(!value);
      setProfileData({
        ...profileData!,
        isImageBlur: !value,
      });
      toast.show("An unexpected error occurred", {
        type: "danger",
      });
    } finally {
      // Any cleanup code that should run regardless of success or failure
    }
  };

  const [isDeleteAccountModalVisible, setIsDeleteAccountModalVisible] =
    useState(false);

  const toast = useToast();

  const hideDeleteAccountModal = () => {
    setIsDeleteAccountModalVisible(false);
  };

  const deleteUserAccount = async () => {
    const isDeleted = await deleteAccount();
    if (isDeleted) {
      clear();
      hideDeleteAccountModal();
      navigation.push(ScreenNames.SignUpScreen);
    } else {
      hideDeleteAccountModal();
      toast.show("Something went wrong!", {
        type: "danger",
      });
    }
  };

  const signOut = async () => {
    const isSignedOut = await signOutUser();
    if (isSignedOut) {
      clear();
      navigation.navigate(ScreenNames.LogInScreen);
      // navigation.dispatch(
      //   CommonActions.reset({
      //     index: 0,
      //     routes: [{ name: ScreenNames.LogInScreen }],
      //   })
      // );
    } else {
      toast.show("Something went wrong!", {
        type: "danger",
      });
    }
  };

  const openAccountSettings =
    (isUnmatched: boolean, blocked?: boolean) => () => {
      navigation.navigate(ScreenNames.AccountSettingsScreen, {
        isUnmatched,
        blocked: blocked ? blocked : false,
      });
    };

  const navigateChangePassword = () => {
    navigation.navigate(ScreenNames.ChangePasswordScreen, {
      email: authorization?.email,
      phone: authorization?.phone,
    });
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    navigationWrapper,
    navigationText,
    iconView,
    primaryIconWrapper,
    logOutText,
    subHeading,
    accountItemWrapper,
    accountItemTitleWrapper,
    accountItemIconWrapper,
    whiteBorder,
    itemDescription,
    toggleView,
  } = styles();

  const { width, height } = Dimensions.get("screen");
  return (
    <>
      <ImageBackground
        source={require("../../../assets/splash_gradient.png")}
        style={container}
      >
        <View
          style={[
            topGradientView,
            {
              paddingTop: height > 800 ? (Platform.OS === "ios" ? 20 : 10) : 0,
            },
          ]}
        >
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

          <View style={headingWrapper}>
            <Text style={heading}>Settings</Text>
          </View>
          <View style={{ flex: 6, marginTop: 10 }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={{ flexGrow: 1 }}
            >
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={subHeading}>Notifications Settings</Text>
                <View>
                  <View style={accountItemWrapper}>
                    <View style={accountItemTitleWrapper}>
                      <Text style={logOutText}>New Message</Text>
                      <Text style={itemDescription}>
                        Notify me when I receive a new message from any match.
                      </Text>
                    </View>
                    <View style={accountItemIconWrapper}>
                      <Switch
                        value={newMessage}
                        onValueChange={(value) => {
                          setNewMessage(value),
                            handleNotificationSettings("newMessage", value);
                        }}
                        thumbColor={"#575757"}
                        trackColor={{
                          false: Colors.primary600,
                          true: Colors.primary1100,
                        }}
                        style={[toggleView, { marginLeft: 10 }]}
                      />
                    </View>
                  </View>
                  <View style={accountItemWrapper}>
                    <View style={accountItemTitleWrapper}>
                      <Text style={logOutText}>Match is Online</Text>
                      <Text style={itemDescription}>
                        Notify me when any match who hasn’t started chatting
                        comes online.
                      </Text>
                    </View>
                    <View style={accountItemIconWrapper}>
                      <Switch
                        value={matchOnline}
                        onValueChange={(value) => {
                          setMatchOnline(value),
                            handleNotificationSettings("matchOnline", value);
                        }}
                        thumbColor={"#575757"}
                        trackColor={{
                          false: Colors.primary600,
                          true: Colors.primary1100,
                        }}
                        style={[toggleView, { marginLeft: 10 }]}
                      />
                    </View>
                  </View>
                  <View style={accountItemWrapper}>
                    <View style={accountItemTitleWrapper}>
                      <Text style={logOutText}>New Profile Views</Text>
                      <Text style={itemDescription}>
                        Notify me instantly when someone views my profile.
                      </Text>
                    </View>
                    <View style={accountItemIconWrapper}>
                      <Switch
                        value={newProfileView}
                        onValueChange={(value) => {
                          setNewProfileView(value),
                            handleNotificationSettings("newProfileView", value);
                        }}
                        thumbColor={"#575757"}
                        trackColor={{
                          false: Colors.primary600,
                          true: Colors.primary1100,
                        }}
                        style={[toggleView, { marginLeft: 10 }]}
                      />
                    </View>
                  </View>
                  <View style={accountItemWrapper}>
                    <View style={accountItemTitleWrapper}>
                      <Text style={logOutText}>New Matches</Text>
                      <Text style={itemDescription}>
                        Notify me when I've matched with someone.
                      </Text>
                    </View>
                    <View style={accountItemIconWrapper}>
                      <Switch
                        value={newMatch}
                        onValueChange={(value) => {
                          setNewMatch(value),
                            handleNotificationSettings("newMatch", value);
                        }}
                        thumbColor={"#575757"}
                        trackColor={{
                          false: Colors.primary600,
                          true: Colors.primary1100,
                        }}
                        style={[toggleView, { marginLeft: 10 }]}
                      />
                    </View>
                  </View>
                  <View style={accountItemWrapper}>
                    <View style={accountItemTitleWrapper}>
                      <Text style={logOutText}>Daily Suggestion Updates</Text>
                      <Text style={itemDescription}>
                        Notify me when my Daily suggestions list is updated.
                      </Text>
                    </View>
                    <View style={accountItemIconWrapper}>
                      <Switch
                        value={dailySuggestionUpdate}
                        onValueChange={(value) => {
                          setDailySuggestionUpdate(value),
                            handleNotificationSettings(
                              "dailySuggestionUpdate",
                              value
                            );
                        }}
                        thumbColor={"#575757"}
                        trackColor={{
                          false: Colors.primary600,
                          true: Colors.primary1100,
                        }}
                        style={[toggleView, { marginLeft: 10 }]}
                      />
                    </View>
                  </View>
                  <View style={accountItemWrapper}>
                    <View style={accountItemTitleWrapper}>
                      <Text style={logOutText}>Membership Offers</Text>
                      <Text style={itemDescription}>
                        Notify me about available packages and discounts.
                      </Text>
                    </View>
                    <View style={accountItemIconWrapper}>
                      <Switch
                        value={membershipOffer}
                        onValueChange={(value) => {
                          setMembershipOffer(value),
                            handleNotificationSettings(
                              "membershipOffer",
                              value
                            );
                        }}
                        thumbColor={"#575757"}
                        trackColor={{
                          false: Colors.primary600,
                          true: Colors.primary1100,
                        }}
                        style={[toggleView, { marginLeft: 10 }]}
                      />
                    </View>
                  </View>
                </View>
                <View style={whiteBorder} />
                <Text style={subHeading}>Privacy Settings</Text>
                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>Photos</Text>
                    <Text style={itemDescription}>
                      Blur my photos for public view; unblur when matched.
                    </Text>
                  </View>
                  <Pressable
                    style={accountItemIconWrapper}
                    onPress={() => setOpenPremiumModal(!isPremium)}
                  >
                    <Switch
                      disabled={!isPremium}
                      value={isImageBlur}
                      onValueChange={(value) => handleBlurImage(value)}
                      thumbColor={"#575757"}
                      trackColor={{
                        false: Colors.primary600,
                        true: Colors.primary1100,
                      }}
                      style={[toggleView, { marginLeft: 10 }]}
                    />
                  </Pressable>
                </View>
                <View style={whiteBorder} />
                <Text style={subHeading}>Account Settings</Text>
                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>Unmatched Users</Text>
                  </View>
                  <View style={accountItemIconWrapper}>
                    <TouchableOpacity
                      style={primaryIconWrapper}
                      onPress={openAccountSettings(true)}
                    >
                      <IconF
                        style={{
                          padding: 11,
                          alignSelf: "center",
                        }}
                        name={"arrow-up-right"}
                        size={23}
                        color={Colors.primary000}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>
                      Profiles I didn’t want to see again
                    </Text>
                  </View>
                  <View style={accountItemIconWrapper}>
                    <TouchableOpacity
                      style={primaryIconWrapper}
                      onPress={
                        isPremium
                          ? openAccountSettings(false)
                          : () => setOpenPremiumModal(!isPremium)
                      }
                    >
                      <IconF
                        style={{
                          padding: 11,
                          alignSelf: "center",
                        }}
                        name={"arrow-up-right"}
                        size={23}
                        color={Colors.primary000}
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>Blocked Profiles</Text>
                  </View>
                  <View style={accountItemIconWrapper}>
                    <TouchableOpacity
                      style={primaryIconWrapper}
                      onPress={
                        isPremium
                          ? openAccountSettings(false, true)
                          : () => setOpenPremiumModal(!isPremium)
                      }
                    >
                      <IconF
                        style={{
                          padding: 11,
                          alignSelf: "center",
                        }}
                        name={"arrow-up-right"}
                        size={23}
                        color={Colors.primary000}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={whiteBorder} />

                {changeEmailLabel && (
                  <View style={accountItemWrapper}>
                    <View style={accountItemTitleWrapper}>
                      <Text style={logOutText}>{changeEmailLabel}</Text>
                    </View>
                    <View style={accountItemIconWrapper}>
                      <TouchableOpacity
                        style={primaryIconWrapper}
                        onPress={() => {
                          navigation.navigate(ScreenNames.ChangeAccountScreen, {
                            isEmail: true,
                          });
                        }}
                      >
                        <IconF
                          style={{
                            padding: 11,
                            alignSelf: "center",
                          }}
                          name={"arrow-up-right"}
                          size={23}
                          color={Colors.primary000}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>{changePhoneLabel}</Text>
                  </View>
                  <View style={accountItemIconWrapper}>
                    <TouchableOpacity
                      style={primaryIconWrapper}
                      onPress={() => {
                        navigation.navigate(ScreenNames.ChangeAccountScreen, {
                          isEmail: false,
                        });
                      }}
                    >
                      <IconF
                        style={{
                          padding: 11,
                          alignSelf: "center",
                        }}
                        name={"arrow-up-right"}
                        size={23}
                        color={Colors.primary000}
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                {(authorization?.providers?.includes("email") ||
                  authorization?.providers?.includes("phone")) && (
                  <View style={accountItemWrapper}>
                    <View style={accountItemTitleWrapper}>
                      <Text style={logOutText}>Change Password</Text>
                    </View>
                    <View style={accountItemIconWrapper}>
                      <TouchableOpacity
                        style={primaryIconWrapper}
                        onPress={navigateChangePassword}
                      >
                        <IconF
                          style={{
                            padding: 11,
                            alignSelf: "center",
                          }}
                          name={"arrow-up-right"}
                          size={23}
                          color={Colors.primary000}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>Privacy and Policy</Text>
                  </View>
                  <View style={accountItemIconWrapper}>
                    <TouchableOpacity
                      style={primaryIconWrapper}
                      onPress={() => {
                        Linking.openURL("https://kumkum.ca/privacy-policy");
                      }}
                    >
                      <IconF
                        style={{
                          padding: 11,
                          alignSelf: "center",
                        }}
                        name={"arrow-up-right"}
                        size={23}
                        color={Colors.primary000}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>Terms and Conditions</Text>
                  </View>
                  <View style={accountItemIconWrapper}>
                    <TouchableOpacity
                      style={primaryIconWrapper}
                      onPress={() => {
                        Linking.openURL("https://kumkum.ca/terms-page");
                      }}
                    >
                      <IconF
                        style={{
                          padding: 11,
                          alignSelf: "center",
                        }}
                        name={"arrow-up-right"}
                        size={23}
                        color={Colors.primary000}
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>Log Out</Text>
                  </View>
                  <View style={accountItemIconWrapper}>
                    <TouchableOpacity
                      style={primaryIconWrapper}
                      onPress={signOut}
                    >
                      <IconM
                        style={{
                          padding: 11,
                          alignSelf: "center",
                        }}
                        name={"logout"}
                        size={20}
                        color={Colors.primary000}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={accountItemWrapper}>
                  <View style={accountItemTitleWrapper}>
                    <Text style={logOutText}>Delete Account</Text>
                  </View>
                  <View style={accountItemIconWrapper}>
                    <TouchableOpacity
                      style={primaryIconWrapper}
                      onPress={() => {
                        setIsDeleteAccountModalVisible(true);
                      }}
                    >
                      <IconA
                        style={{
                          padding: 11,
                          alignSelf: "center",
                        }}
                        name={"delete"}
                        size={20}
                        color={Colors.primary000}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
          <WarningModal
            visible={isDeleteAccountModalVisible}
            hideModal={hideDeleteAccountModal}
            onPressButton={deleteUserAccount}
            title={"Are you sure you want to delete this account?"}
            descriptionValue={
              "All your profile data and connections will be lost permanently"
            }
            buttonTitle={"Delete Account"}
            skipTextEnabled={true}
            skipTextValue={"Cancel & Go Back"}
            onPressSkip={hideDeleteAccountModal}
            isCloseIconVisible={false}
          />
          <WarningModal
            visible={openPremiumModal}
            hideModal={() => setOpenPremiumModal(false)}
            onPressButton={() => setOpenPremiumModal(false)}
            title={"Ops!"}
            descriptionValue={"This feature is exclusive to Premium users."}
            buttonTitle={"Upgrade to Premium"}
            buttonSize={"small"}
            skipTextEnabled={true}
            skipTextValue={"Cancel & Go back"}
            isCloseIconVisible={false}
          />
        </View>
      </ImageBackground>
    </>
  );
};

export default SettingsScreen;
