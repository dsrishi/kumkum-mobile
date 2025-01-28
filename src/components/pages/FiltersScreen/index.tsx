import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import {
  Dimensions,
  Image,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FilteredValues, LocationType } from "../../../dataTypes";
import {
  careers,
  careersForFilters,
  educations,
  religions,
} from "../../../constants";
import {
  getPreferredReligion,
  updateFilters,
} from "../../../services/ProfileServices/ProfileService";
import react, { FC, useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Colors } from "../../../../globalStyles";
import DButton from "../../ui/atoms/DButton";
import { Dropdown } from "react-native-element-dropdown";
import IconF from "react-native-vector-icons/Feather";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import Slider from "@react-native-community/slider";
import styles from "./styles";
import DTextInput from "../../ui/atoms/DTextInput";

const FiltersScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.FiltersScreen>["navigation"]
    >();

  const route =
    useRoute<BottomNavigationScreenProps<ScreenNames.FiltersScreen>["route"]>();

  const { location, filteredValues } = route.params as {
    location: string;
    filteredValues: FilteredValues;
  };

  const defaultFilteredValues = {
    filterDistance: 0,
    filterMaxAge: 0,
    filterMaxHeight: 0,
    filterMinAge: 0,
    filterMinHeight: 0,
    filterReligion: "",
    filterEducation: "",
    filterCareer: "",
  };

  const [isReligionFocus, setIsReligionFocus] = useState<boolean>(false);
  const [isEducationFocus, setIsEducationFocus] = useState<boolean>(false);
  const [isCareerFocus, setIsCareerFocus] = useState<boolean>(false);

  //Constants to store values of filters
  const [distance, setDistance] = useState<number>(
    filteredValues.filterDistance || defaultFilteredValues.filterDistance
  );
  const [age, setAge] = useState<number[]>([
    filteredValues.filterMinAge || defaultFilteredValues.filterMinAge,
    filteredValues.filterMaxAge || defaultFilteredValues.filterMaxAge,
  ]);
  const [height, setHeight] = useState<number[]>([
    filteredValues.filterMinHeight || defaultFilteredValues.filterMinHeight,
    filteredValues.filterMaxHeight || defaultFilteredValues.filterMaxHeight,
  ]);
  const [religion, setReligion] = useState<string>("");
  const [education, setEducation] = useState<string>(
    filteredValues.filterEducation || defaultFilteredValues.filterEducation
  );
  const [career, setCareer] = useState<string>(
    filteredValues.filterCareer || defaultFilteredValues.filterCareer
  );

  const [defaultReligion, setDefaultReligion] = useState<string>("");

  const getDefaultReligion = async () => {
    await getPreferredReligion().then((res) => {
      if (res.data) {
        setDefaultReligion(res.data[0].religionPref);
        if (filteredValues.filterReligion === null) {
          setReligion(res.data[0].religionPref);
        } else {
          setReligion(filteredValues.filterReligion);
        }
      } else {
        console.log("Error in fetching religion", res.error);
      }
    });
  };

  useEffect(() => {
    getDefaultReligion();
  }, []);

  const applyFilters = async () => {
    await updateFilters(
      age[0],
      age[1],
      height[0],
      height[1],
      distance,
      religion,
      education,
      career
    ).then((res) => {
      if (res.data) {
        console.log(res.data, "Filters updated successfully");
        navigation.navigate(ScreenNames.SuggestionsScreen);
      } else {
        console.log("Error in updating filters", res.error);
      }
    });
  };

  const resetFilters = async () => {
    await updateFilters(
      // defaultFilteredValues.filterMinAge,
      // defaultFilteredValues.filterMaxAge,
      // defaultFilteredValues.filterMinHeight,
      // defaultFilteredValues.filterMaxHeight,
      // defaultFilteredValues.filterDistance,
      // defaultReligion,
      // defaultFilteredValues.filterEducation,
      // defaultFilteredValues.filterCareer
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ).then((res) => {
      if (res.data) {
        console.log(res.data, "Filters reset successful");
        navigation.navigate(ScreenNames.SuggestionsScreen);
      } else {
        console.log("Error in resetting filters", res.error);
      }
    });
    setDistance(defaultFilteredValues.filterDistance);
    setAge([
      defaultFilteredValues.filterMinAge,
      defaultFilteredValues.filterMaxAge,
    ]);
    setHeight([
      defaultFilteredValues.filterMinHeight,
      defaultFilteredValues.filterMaxHeight,
    ]);
    setReligion(defaultFilteredValues.filterReligion);
    setEducation(defaultFilteredValues.filterEducation);
    setCareer(defaultFilteredValues.filterCareer);
  };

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
              <Text style={contentText}>Current Location : {location}</Text>
            </View>
            <View style={contentView}>
              <Text style={subTitle}>Distance</Text>
              <Text style={contentText}>
                Up to {Math.ceil(distance)}km away
              </Text>
              <Slider
                style={{ width: "95%" }}
                value={distance}
                minimumValue={5}
                maximumValue={100}
                minimumTrackTintColor={Colors.primary000}
                maximumTrackTintColor={Colors.primary400}
                thumbTintColor={Colors.primary000}
                onValueChange={(value) => setDistance(Math.ceil(value))}
              />
            </View>
            <View style={contentView}>
              <Text style={subTitle}>Age</Text>
              <Text style={contentText}>
                Between {age[0]} and {age[1]}
              </Text>
              <MultiSlider
                values={[age[0], age[1]]}
                containerStyle={{ paddingHorizontal: 15 }}
                sliderLength={Dimensions.get("window").width - 78}
                trackStyle={{ height: 4 }}
                onValuesChange={(values) => setAge(values)}
                min={5}
                max={80}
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
              <Text style={subTitle}>Height (cm)</Text>
              <Text style={contentText}>
                Between {height[0]} and {height[1]}
              </Text>
              <MultiSlider
                values={[height[0], height[1]]}
                containerStyle={{ paddingHorizontal: 15 }}
                sliderLength={Dimensions.get("window").width - 78}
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
                value={education}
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
                data={careersForFilters}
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
            {/* {career && career === "not_listed" ? (
              <View
                style={{
                  marginBottom: 20,
                  paddingTop: 10,
                }}
              >
                <DTextInput
                  placeholder="Type your career"
                  placeholderTextColor={Colors.primary600}
                  onChangeText={(text) => setCareer(text)}
                />
              </View>
            ) : null} */}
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
            <DButton title="Apply Filters" onPress={applyFilters} isPrimary />
            <Text style={skipText} onPress={resetFilters}>
              Reset Filters
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FiltersScreen;
