import { Text, View } from "react-native";

import { FC } from "react";
import GalleryImageUploadSection from "../GalleryImageUploadSection";
import { ProfilePictureType } from "../../../../../dataTypes";
import { EditImageType } from "../components/EditPhotos";

interface Props {
  images: EditImageType[];
  onPressAddMore?: () => void;
  onPressRemove?: (index: number) => void;
}

const GalleryImageSectionList: FC<Props> = ({
  images,
  onPressAddMore,
  onPressRemove,
}) => {
  const renderImageSquares = () => {
    const imageSquares = [];

    for (let i = 0; i < 4; i++) {
      imageSquares.push(
        <GalleryImageUploadSection
          key={i}
          image={images[i]}
          onPressAddMore={onPressAddMore}
          onPressRemove={() => onPressRemove && onPressRemove(i)}
        />
      );
    }

    return imageSquares;
  };

  return (
    <View style={{ width:'100%',justifyContent:'center',alignItems:'baseline' }}>
      <View style={{flexDirection: "row",paddingLeft:12}}>{renderImageSquares().slice(0, 2)}</View>
      <View style={{flexDirection: "row",paddingLeft:12}}>{renderImageSquares().slice(2, 4)}</View>
    </View>
  );
};

export default GalleryImageSectionList;
