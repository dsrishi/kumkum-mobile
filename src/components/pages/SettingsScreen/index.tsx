import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../globalStyles";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import IconM from "react-native-vector-icons/MaterialIcons";
import { signOutUser } from "../../../services/supabase/SupabaseAuth";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";

const SettingsScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.SettingsScreen>["navigation"]
    >();

  const toast = useToast();

  const signOut = async () => {
    const isSignedOut = await signOutUser();
    if (isSignedOut) {
      navigation.navigate(ScreenNames.LogInScreen);
    } else {
      toast.show("Something went wrong!", {
        type: "danger",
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
    navigationWrapper,
    navigationText,
    iconView,
    primaryIconWrapper,
    logOutText,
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
        <View style={{ flex: 1 }}>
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
          <Text style={heading}>Settings</Text>
        </View>
        <View style={{ flex: 8, marginTop: 30 }}>
          <View
            style={{
              flexDirection: "row",
            }}
          >
            <View style={{ alignSelf: "center", marginLeft: 8, flex: 0.8 }}>
              <Text style={logOutText}>LogOut</Text>
            </View>
            <TouchableOpacity style={primaryIconWrapper} onPress={signOut}>
              <IconM
                style={{ padding: 10, alignSelf: "center" }}
                name={"logout"}
                size={25}
                color={Colors.primary000}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SettingsScreen;
