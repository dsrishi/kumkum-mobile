import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import {
  Image,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { careers, educations, religions } from "../../../constants";
import react, { FC, useState } from "react";

import { Colors } from "../../../../globalStyles";
import DButton from "../../ui/atoms/DButton";
import { Dropdown } from "react-native-element-dropdown";
import IconF from "react-native-vector-icons/Feather";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import Slider from "@react-native-community/slider";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const FiltersScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.FiltersScreen>["navigation"]
    >();
  const [distance, setDistance] = useState<number>(80);
  const [age, setAge] = useState<number[]>([18, 50]);
  const [height, setHeight] = useState<number[]>([80, 180]);
  const [religion, setReligion] = useState<string>("");
  const [isReligionFocus, setIsReligionFocus] = useState<boolean>(false);
  const [education, setEducation] = useState<string>("");
  const [isEducationFocus, setIsEducationFocus] = useState<boolean>(false);
  const [career, setCareer] = useState<string>("");
  const [isCareerFocus, setIsCareerFocus] = useState<boolean>(false);
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    headingText,
    subTitle,
    contentView,
    contentText,
    footerView,
    skipText,
    navigationText,
    iconView,
    navigationWrapper,
    toggleView,
    dropdown,
    placeholderStyle,
    selectedTextStyle,
    iconStyle,
    inputSearchStyle,
    dropDownContainer,
    dropDownText,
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
          <Text style={headingText}>Filters</Text>
        </View>
        <View style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ maxHeight: "85%" }}
          >
            <View style={contentView}>
              <Text style={subTitle}>Location</Text>
              <Text style={contentText}>Current Location : Colombo</Text>
            </View>
            <View style={contentView}>
              <Text style={subTitle}>Distance</Text>
              <Text style={contentText}>
                Up to {parseFloat(distance.toFixed(2))}km away
              </Text>
              <Slider
                style={{ width: "95%" }}
                value={distance}
                minimumValue={5}
                maximumValue={100}
                minimumTrackTintColor={Colors.primary000}
                maximumTrackTintColor={Colors.primary400}
                thumbTintColor={Colors.primary000}
                onValueChange={(value) => setDistance(value)}
              />
            </View>
            <View style={contentView}>
              <Text style={subTitle}>Age</Text>
              <Text style={contentText}>
                Between {age[0]} and {age[1]}
              </Text>
              <MultiSlider
                values={[age[0], age[1]]}
                containerStyle={{ paddingHorizontal: 5 }}
                sliderLength={330}
                trackStyle={{ height: 4 }}
                onValuesChange={(values) => setAge(values)}
                min={5}
                max={100}
                step={1}
                allowOverlap
                snapped
                selectedStyle={{
                  backgroundColor: Colors.primary000,
                  borderColor: Colors.primary000,
                }}
                unselectedStyle={{
                  backgroundColor: Colors.primary400,
                  borderColor: Colors.primary400,
                }}
                markerStyle={{
                  backgroundColor: Colors.primary000,
                  borderColor: Colors.primary000,
                }}
                pressedMarkerStyle={{
                  backgroundColor: Colors.primary000,
                  borderColor: Colors.primary000,
                }}
              />
            </View>
            <View style={[contentView, { flexDirection: "row" }]}>
              <View style={{ flex: 8 }}>
                <Text style={contentText}>
                  Expand search by 2 years if you haven't found a match yet.
                </Text>
              </View>
              <Switch
                //value={selectedOptions[index]?.preferNotToSay || false}
                onValueChange={(value) => {}}
                thumbColor={"#575757"}
                trackColor={{
                  false: Colors.primary600,
                  true: Colors.primary300,
                }}
                style={toggleView}
              />
            </View>
            <View style={contentView}>
              <Text style={subTitle}>Height</Text>
              <Text style={contentText}>
                Between {height[0]} and {height[1]}
              </Text>
              <MultiSlider
                values={[height[0], height[1]]}
                containerStyle={{ paddingHorizontal: 5 }}
                sliderLength={330}
                trackStyle={{ height: 4 }}
                onValuesChange={(values) => setHeight(values)}
                min={5}
                max={300}
                step={1}
                allowOverlap
                snapped
                selectedStyle={{
                  backgroundColor: Colors.primary000,
                  borderColor: Colors.primary000,
                }}
                unselectedStyle={{
                  backgroundColor: Colors.primary400,
                  borderColor: Colors.primary400,
                }}
                markerStyle={{
                  backgroundColor: Colors.primary000,
                  borderColor: Colors.primary000,
                }}
                pressedMarkerStyle={{
                  backgroundColor: Colors.primary000,
                  borderColor: Colors.primary000,
                }}
              />
            </View>
            <View style={contentView}>
              <Text style={subTitle}>Religion</Text>
              <Dropdown
                style={dropdown}
                placeholderStyle={placeholderStyle}
                selectedTextStyle={selectedTextStyle}
                inputSearchStyle={inputSearchStyle}
                containerStyle={dropDownContainer}
                itemTextStyle={dropDownText}
                iconStyle={iconStyle}
                activeColor={Colors.primary600}
                data={religions}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={"Choose a religion to connect with"}
                searchPlaceholder="Search..."
                value={religion}
                onFocus={() => setIsReligionFocus(true)}
                onBlur={() => setIsReligionFocus(false)}
                onChange={(item) => {
                  setReligion(item.value);
                  setIsReligionFocus(false);
                }}
              />
            </View>
            <View style={contentView}>
              <Text style={subTitle}>Education</Text>
              <Dropdown
                style={dropdown}
                placeholderStyle={placeholderStyle}
                selectedTextStyle={selectedTextStyle}
                inputSearchStyle={inputSearchStyle}
                containerStyle={dropDownContainer}
                itemTextStyle={dropDownText}
                iconStyle={iconStyle}
                activeColor={Colors.primary600}
                data={educations}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={"Choose an education level to connect with"}
                searchPlaceholder="Search..."
                value={religion}
                onFocus={() => setIsEducationFocus(true)}
                onBlur={() => setIsEducationFocus(false)}
                onChange={(item) => {
                  setEducation(item.value);
                  setIsEducationFocus(false);
                }}
              />
            </View>
            <View style={contentView}>
              <Text style={subTitle}>Career</Text>
              <Dropdown
                style={dropdown}
                placeholderStyle={placeholderStyle}
                selectedTextStyle={selectedTextStyle}
                inputSearchStyle={inputSearchStyle}
                containerStyle={dropDownContainer}
                itemTextStyle={dropDownText}
                iconStyle={iconStyle}
                activeColor={Colors.primary600}
                data={careers}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={"Choose a Career to connect with"}
                searchPlaceholder="Search..."
                value={career}
                onFocus={() => setIsCareerFocus(true)}
                onBlur={() => setIsCareerFocus(false)}
                onChange={(item) => {
                  setCareer(item.value);
                  setIsCareerFocus(false);
                }}
              />
            </View>
            <View style={[contentView, { flexDirection: "row" }]}>
              <View style={{ flex: 8 }}>
                <Text style={subTitle}>Premium Users Only</Text>
              </View>
              <Switch
                //value={selectedOptions[index]?.preferNotToSay || false}
                onValueChange={(value) => {}}
                thumbColor={"#575757"}
                trackColor={{
                  false: Colors.primary600,
                  true: Colors.primary300,
                }}
                style={toggleView}
              />
            </View>
          </ScrollView>
        </View>
        <View style={footerView}>
          <View>
            <DButton title="Apply Filters" onPress={() => {}} isPrimary />
            <Text style={skipText}>Reset Filters</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FiltersScreen;
