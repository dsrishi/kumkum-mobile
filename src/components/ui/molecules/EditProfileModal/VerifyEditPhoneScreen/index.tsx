import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { Image, Text, TouchableOpacity, View } from "react-native";
import React, { FC, useEffect, useState } from "react";
import {
  CreateProfileScreenProps,
  ScreenNames,
  VerificationScreenProps,
} from "../../../../../navigationTypes";
import {
  updateUserPhone,
  verifyOTPForPhoneVerification,
} from "../../../../../services/supabase/SupabaseAuth";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import SuccessModal from "../../../organisms/SuccessModal";
import styles from "./styles";
import { useToast } from "react-native-toast-notifications";

const VerifyEditPhoneScreen: FC = () => {
  const toast = useToast();
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.VerifyEditPhoneScreen>["navigation"]
    >();

  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.VerifyEditPhoneScreen>["route"]
    >();
  const CELL_COUNT = 6;

  const [secondsLeft, setSecondsLeft] = useState(60);
  const [value, setValue] = useState("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prevSeconds) => {
        if (prevSeconds <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prevSeconds - 1;
      });
    }, 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const secs = seconds % 60;
    return `${secs < 10 ? "0" : ""}${secs} Sec`;
  };

  const onCloseSuccessModal = () => {
    setSuccessModalVisible(false);
  };

  const navigateToSummaryScreen = () => {
    setSuccessModalVisible(false);
    navigation.goBack();
  };

  const resendCode = async () => {
    if(route.params?.selectedNumber){
      await updateUserPhone(route.params?.selectedNumber || "");
    }else{
      toast.show("Phone number is not found", {
        type: "success",
      });
    }
    
  };

  const onPressNext = async () => {
    if (route.params?.selectedNumber) {
      const isVerify = await verifyOTPForPhoneVerification(route.params?.selectedNumber, value);

      if(isVerify?.error){
        toast.show("OTP is incorrect", {
          type: "danger",
        });
        return;
      }
      if(isVerify?.data){
        setSuccessModalVisible(true);
      }
    }
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    heading,
    subHeading,
    codeFieldRoot,
    cellRoot,
    cellText,
    focusCell,
    supportText,
    highlightedText,
    navigationText,
    iconView,
    navigationWrapper,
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
        <View style={{ flex: 2 }}>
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
          <Text style={heading}>
            Let’s verify your Phone number for a Strong community!
          </Text>
          <Text style={subHeading}>
            Enter the code we sent to {route.params?.selectedNumber}
          </Text>
        </View>
        <View
          style={{
            paddingTop: 20,
            flex: 5,
          }}
        >
          <View>
            <CodeField
              ref={ref}
              {...props}
              value={value}
              onChangeText={setValue}
              cellCount={CELL_COUNT}
              rootStyle={codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({ index, symbol, isFocused }) => (
                <View
                  // Make sure that you pass onLayout={getCellOnLayoutHandler(index)} prop to root component of "Cell"
                  onLayout={getCellOnLayoutHandler(index)}
                  key={index}
                  style={[cellRoot, isFocused && focusCell]}
                >
                  <Text style={cellText}>
                    {symbol || (isFocused ? <Cursor /> : null)}
                  </Text>
                </View>
              )}
            />
          </View>
          <View style={{ flexDirection: "row" }}>
            <Text style={supportText}>Didn't receive the code?</Text>
            {secondsLeft !== 0 ? (
              <Text style={supportText}>
                {" "}
                Resend code in {formatTime(secondsLeft)}
              </Text>
            ) : (
              <TouchableOpacity onPress={resendCode}>
                <Text style={highlightedText}> Resend Code</Text>
              </TouchableOpacity>
            )}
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
          {secondsLeft === 0 || value.length === 4 ? (
            <View>
              <DButton title="Verify" isPrimary onPress={onPressNext} />
            </View>
          ) : null}
        </View>
      </View>
      <SuccessModal
        title={"Phone Number"}
        subTitle={"Verified Successfully!"}
        buttonText={"Next"}
        isVisible={successModalVisible}
        onClose={onCloseSuccessModal}
        onPress={navigateToSummaryScreen}
      />
    </View>
  );
};

export default VerifyEditPhoneScreen;
