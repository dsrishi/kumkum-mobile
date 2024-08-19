import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import styles from "./styles";
import { updateBio } from "../../../../../services/ProfileServices/ProfileService";
import { useNavigation } from "@react-navigation/native";

const ConfirmBioScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ConfirmBioScreen>["navigation"]
    >();
  const [generatedBio, setGeneratedBio] = useState<string>(
    "Hiking enthusiast & sushi lover  🍥🥢 seeks partner-in-crime!  Software Engineer seeking active & kind partner. Up for adventures 🏂 (weekends!) & relaxation (movie nights - sci-fi fan!). Gym regular, open to serious relationship. 💌 Equality & environment matter!"
  );
  const navigateToShareDetailsScreen = () => {
    navigation.navigate(ScreenNames.BioShareDetailsScreen);
  };

  const onPressContinue = async () => {
    await updateBio(generatedBio).then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        navigateToShareDetailsScreen();
      }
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
    skipText,
    addImageWrapper,
    addImageInnerWrapper,
    maxWordCountText,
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
          <ProfileProgressBarSection progress={2} />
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
            Here's your bio! Feel free to customize it as you wish.
          </Text>
        </View>
        <View style={{ flex: 5 }}>
          <View style={addImageWrapper}>
            <TextInput
              style={addImageInnerWrapper}
              onChangeText={(text) => {
                setGeneratedBio(text);
              }}
              textAlign="left"
              multiline
              value={generatedBio}
            />
            <Text style={maxWordCountText}>(Max: 250 Characters)</Text>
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
              title="Looks good, Continue"
              onPress={onPressContinue}
              isPrimary
            />
            <Text style={skipText} onPress={() => {}}>
              I'll do this later.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ConfirmBioScreen;
