import { Image, TouchableOpacity, View } from "react-native";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconA from "react-native-vector-icons/AntDesign";
import { ProfilePictureType } from "../../../../dataTypes";
import styles from "./styles";

interface Props {
  key: number;
  image: ProfilePictureType;
  onPressAddMore?: () => void;
  onPressRemove?: (index: number) => void;
  onPressEdit?: () => void;
}

const ImageUploadSection: FC<Props> = ({
  key,
  image,
  onPressAddMore,
  onPressRemove,
  onPressEdit,
}) => {
  const {
    addImageWrapper,
    addImageInnerWrapper,
    addImageIconWrapper,
    addImageIconView,
    imageView,
    closeIconView,
    editImageIconWrapper,
    viewImageInnerWrapper,
  } = styles();
  return (
    <View>
      <View key={key}>
        {image ? (
          <View style={addImageWrapper}>
            <View style={viewImageInnerWrapper}>
              <View style={addImageIconWrapper}>
                <Image
                  style={imageView}
                  source={{
                    uri: image?.blobUrl,
                  }}
                />
              </View>
              <TouchableOpacity
                style={closeIconView}
                onPress={() => {
                  onPressRemove && onPressRemove(key);
                }}
              >
                <IconA name={"close"} size={12} color={Colors.primary300} />
              </TouchableOpacity>
              <TouchableOpacity style={editImageIconWrapper} onPress={onPressEdit}>
                <IconA
                  style={{ padding: 5 }}
                  name={"edit"}
                  size={18}
                  color={Colors.primary300}
                />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={addImageWrapper}>
            <TouchableOpacity
              style={addImageInnerWrapper}
              onPress={onPressAddMore}
            >
              <View style={addImageIconWrapper}>
                <IconA
                  style={addImageIconView}
                  name={"plus"}
                  size={18}
                  color={Colors.primary300}
                />
              </View>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default ImageUploadSection;
