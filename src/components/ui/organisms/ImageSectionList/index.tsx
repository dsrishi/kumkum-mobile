import { Text, View } from "react-native";

import { FC } from "react";
import ImageUploadSection from "../../molecules/ImageUploadSection";
import { ProfilePictureType } from "../../../../dataTypes";
import styles from "./styles";

interface Props {
  images: ProfilePictureType[];
  onPressAddMore?: () => void;
  onPressRemove?: (index: number) => void;
  onPressEdit?: () => void;
}

const ImageSectionList: FC<Props> = ({
  images,
  onPressAddMore,
  onPressRemove,
  onPressEdit,

}) => {
  const { imageRow } = styles();
  const renderImageSquares = () => {
    const imageSquares = [];

    for (let i = 0; i < 4; i++) {
      imageSquares.push(
        <ImageUploadSection
          key={i}
          image={images[i]}
          onPressAddMore={onPressAddMore}
          onPressEdit={onPressEdit && onPressEdit}
          onPressRemove={() => onPressRemove && onPressRemove(i)}
        />
      );
    }

    return imageSquares;
  };

  return (
    <View>
      <View style={imageRow}>{renderImageSquares().slice(0, 2)}</View>
      <View style={imageRow}>{renderImageSquares().slice(2, 4)}</View>
    </View>
  );
};

export default ImageSectionList;
