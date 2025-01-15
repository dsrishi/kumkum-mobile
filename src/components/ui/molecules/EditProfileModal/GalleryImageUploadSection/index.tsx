import { Image, TouchableOpacity, View } from "react-native";
import { FC } from "react";
import IconA from "react-native-vector-icons/AntDesign";
import styles from "./styles";
import { Colors } from "../../../../../../globalStyles";
import { EditImageType } from "../components/EditPhotos";

interface Props {
  key: number;
  image: EditImageType;
  onPressAddMore?: () => void;
  onPressRemove?: (index: number) => void;
}

const GalleryImageUploadSection: FC<Props> = ({
  key,
  image,
  onPressAddMore,
  onPressRemove,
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
    <View style={{width:'45%'}}>
      <View key={key}>
        {(image?.url || image?.base64) ? (
          <View style={addImageWrapper}>
            <View style={viewImageInnerWrapper}>
              <View style={addImageIconWrapper}>
                <Image
                  style={imageView}
                  source={{
                    uri: image.url ? image.url : image.base64,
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
              {/* <TouchableOpacity style={editImageIconWrapper}>
                <IconA
                  style={{ padding: 5 }}
                  name={"edit"}
                  size={18}
                  color={Colors.primary300}
                />
              </TouchableOpacity> */}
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

export default GalleryImageUploadSection;
