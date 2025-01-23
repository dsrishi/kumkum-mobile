import { Text, View } from "react-native";

import { FC } from "react";
import GalleryImageUploadSection from "../../molecules/GalleryImageUploadSection";
import styles from "./styles";

interface Props {
  images: string[];
  onPressAddMore?: () => void;
  onPressRemove?: (index: number) => void;
  isEditOption?: boolean;
}

const GalleryImageSectionList: FC<Props> = ({
  images,
  onPressAddMore,
  onPressRemove,
  isEditOption
}) => {
  const { imageRow } = styles();
  const renderImageSquares = () => {
    const imageSquares = [];

    for (let i = 0; i < 4; i++) {
      imageSquares.push(
        <GalleryImageUploadSection
          key={i}
          image={images[i]}
          onPressAddMore={onPressAddMore}
          onPressRemove={() => onPressRemove && onPressRemove(i)}
          isEditOption={isEditOption}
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

export default GalleryImageSectionList;
