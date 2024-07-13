import { Dimensions, Image, TouchableOpacity, View } from "react-native";
import { Modal, Portal, Text } from "react-native-paper";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconI from "react-native-vector-icons/Ionicons";
import IconMC from "react-native-vector-icons/MaterialCommunityIcons";
import IconO from "react-native-vector-icons/Octicons";
import styles from "./styles";

interface Props {
  visible: boolean;
  hideModal: () => void;
  onPressViewHoroscope?: () => void;
}

const ProfilePreviewModal: FC<Props> = ({
  visible,
  hideModal,
  onPressViewHoroscope,
}) => {
  const width = Dimensions.get("screen").width;
  const {
    modalContainer,
    modalWrapper,
    imageContainer,
    imageContentContainer,
    contentTitleText,
    subContentText,
    percentageWrapper,
    percentageText,
    descriptionWrapper,
    descriptionText,
    detailRowWrapper,
    detailRowInnerWrapperLeft,
    detailRowInnerWrapperRight,
    detailsText,
    textButton,
  } = styles(width);
  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={modalContainer}
      >
        <View style={modalWrapper}>
          <View>
            <Image
              style={imageContainer}
              source={require("../../../../assets/profile_card_preview.png")}
            />
            <View style={imageContentContainer}>
              <View style={{ flexDirection: "column" }}>
                <Text style={contentTitleText}>Vishnu_Y90</Text>
                <View style={{ flexDirection: "row" }}>
                  <IconO
                    name="dot-fill"
                    size={20}
                    color={Colors.secondary000}
                  />
                  <Text style={subContentText}>Last seen Today</Text>
                </View>
              </View>
              <View>
                <View style={percentageWrapper}>
                  <Text style={percentageText}>34%</Text>
                </View>
              </View>
            </View>
          </View>
          <View style={descriptionWrapper}>
            <View style={{ flexDirection: "row" }}>
              <Text>👋</Text>
              <Text style={descriptionText}>
                Bookworm by day, karaoke champion by night. Looking for someone
                who can appreciate both my quiet side and my love for belting
                out a good tune!
              </Text>
            </View>
          </View>
          <View style={{ alignSelf: "center" }}>
            <View style={detailRowWrapper}>
              <View style={detailRowInnerWrapperLeft}>
                <IconI
                  name="shield-checkmark-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>Phone, Email</Text>
              </View>
              <View style={detailRowInnerWrapperRight}>
                <IconI
                  name="briefcase-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>Software Engineer</Text>
              </View>
            </View>
            <View style={detailRowWrapper}>
              <View style={detailRowInnerWrapperLeft}>
                <IconI
                  name="location-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>Jaffna, SL</Text>
              </View>
              <View style={detailRowInnerWrapperRight}>
                <IconI
                  name="heart-half-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>Single</Text>
              </View>
            </View>
            <View style={detailRowWrapper}>
              <View style={detailRowInnerWrapperLeft}>
                <IconMC
                  name="cake-variant-outline"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>31yrs</Text>
              </View>
              <View style={detailRowInnerWrapperRight}>
                <IconMC
                  name="arrow-up-down"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>154cm</Text>
              </View>
            </View>
            <View style={detailRowWrapper}>
              <View
                style={{
                  flexDirection: "row",
                }}
              >
                <IconI
                  name="star-half-outline"
                  size={18}
                  style={{ paddingTop: 5 }}
                  color={Colors.primary600}
                />
                <TouchableOpacity style={textButton}>
                  <Text style={detailsText}>View Horoscope</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </Portal>
  );
};

export default ProfilePreviewModal;
