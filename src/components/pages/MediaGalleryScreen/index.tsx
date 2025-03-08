import {
  BottomNavigationScreenProps,
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useCallback, useState } from "react";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import { MainProfileType, ProfilePictureType } from "../../../dataTypes";
import {
  deleteInteractions,
  getProfileDataById,
  getProfilePictureById,
  updateUnmatched,
} from "../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import useGqlQuery from "../../../graphQl/useGqlQuery";
import AccountSettingCard from "../../ui/molecules/AccountSettingCard";
import { SUPER_DISLIKES } from "../../../graphQl/SuperDislike/superDislikes";
import { ActivityIndicator } from "react-native-paper";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../globalStyles";
import { UNMATCHED } from "../../../graphQl/UnmatchedUser/unMatches";
import { useToast } from "react-native-toast-notifications";
import ProfilePreviewModal from "../../ui/organisms/ProfilePreviewModal";
import IconF from "react-native-vector-icons/Feather";
import {
  getChatAllMedia,
  updateChatBlocked,
} from "../../../services/ChatServices/ChatService";
import { useGlobalContext } from "../../../context/globalStore";
import ImagePreviewModal from "../../ui/organisms/ImagePreviewModal";

const MediaGalleryScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.MediaGalleryScreen>["navigation"]
    >();

  const toast = useToast();

  const route =
    useRoute<
      BottomNavigationScreenProps<ScreenNames.MediaGalleryScreen>["route"]
    >();

  const { chatId, partnerId, patnerName } = route.params as {
    chatId: string;
    partnerId: string | undefined;
    patnerName: string | undefined;
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    navigationWrapper,
    iconView,
    navigationText,
  } = styles();

  const { width, height } = Dimensions.get("screen");
  const { profileData } = useGlobalContext();

  // Media gallery states
  const [mediaItems, setMediaItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [selectedMedia, setSelectedMedia] = useState<any>(null);
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [filterType, setFilterType] = useState<
    "SENT_BY" | "RECEIVED_BY" | "ALL"
  >("ALL");

  // Calculate dimensions for grid items
  const numColumns = 3;
  const itemWidth = (width - 40) / numColumns;
  const itemHeight = itemWidth;

  // Load media items
  const loadMediaItems = useCallback(
    async (pageNum: number = 1, reset: boolean = false , _filterType : "SENT_BY" | "RECEIVED_BY" | "ALL") => {
      try {
        setIsLoading(true);
        const limit = 20;
        //const offset = (pageNum - 1) * limit;

        // Get media from chat service
        const response = await getChatAllMedia(chatId, {
          page: pageNum,
          limit,
          partnerId: _filterType === "RECEIVED_BY" ? partnerId : null,
          filterType:_filterType,
        });

        if (response && response.data && response.data.length > 0) {
          if (reset) {
            setMediaItems(response.data);
          } else {
            setMediaItems((prev) => [...prev, ...response.data]);
          }
          setHasMore(response.data.length === limit);
        } else {
          setHasMore(false);
          if (pageNum === 1) {
            setMediaItems([]);
          }
        }
      } catch (error) {
        console.error("Failed to load media:", error);
        toast.show("Failed to load media", { type: "danger" });
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Initial load
  useFocusEffect(
    useCallback(() => {
      loadMediaItems(1, true, filterType);
      return () => {
        // Cleanup if needed
      };
    }, [loadMediaItems])
  );

  // Handle filter change
  const handleFilterChange = async (newFilterType: "SENT_BY" | "RECEIVED_BY" | "ALL") => {
    setFilterType(newFilterType);
    setPage(1); // Reset page to 1
    await loadMediaItems(1, true, newFilterType); // Reload with page 1 and reset data
  };

  // Load more when end reached
  const handleLoadMore = () => {
    if (!isLoading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadMediaItems(nextPage,false,filterType);
    }
  };

  // Handle media item press
  const handleMediaPress = (item: any) => {
    setSelectedMedia(item);
    setShowPreview(true);
  };

  // Render media item
  const renderMediaItem = ({ item }: { item: any }) => {
    const isVideo = item.type === "video";

    return (
      <TouchableOpacity
        onPress={() => handleMediaPress(item)}
        style={{
          width: itemWidth,
          height: itemHeight,
          padding: 2,
        }}
      >
        <Image
          source={{
            uri:
              "https://sb-datingapp.upviewtech.com/storage/v1/object/public/everfound/" +
              item.message,
          }}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 8,
          }}
          resizeMode="cover"
        />
        {isVideo && (
          <View
            style={{
              position: "absolute",
              right: 8,
              bottom: 8,
              backgroundColor: "rgba(0,0,0,0.5)",
              borderRadius: 12,
              padding: 4,
            }}
          >
            <IconF name="play" size={16} color="#FFFFFF" />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  // Render footer loader
  const renderFooter = () => {
    if (!isLoading) return null;
    return (
      <View style={{ paddingVertical: 20 }}>
        <ActivityIndicator animating size="large" color={Colors.primary600} />
      </View>
    );
  };

  // Render empty state
  const renderEmpty = () => {
    if (isLoading && page === 1) return null;

    return (
      <View style={headingWrapper}>
        <Text style={heading}>
          {mediaItems.length > 0 ? "Media Gallery 👀" : "No Media 👀"}
        </Text>
        {mediaItems.length === 0 && (
          <Text style={subHeading}>
            You don't have any media yet. Upload some photos or videos to get
            started.
          </Text>
        )}
      </View>
    );
  };

  return (
    <>
      <ImageBackground
        source={require("../../../assets/splash_gradient.png")}
        style={container}
      >
        <View
          style={[
            topGradientView,
            {
              paddingTop: height > 800 ? (Platform.OS === "ios" ? 20 : 10) : 0,
            },
          ]}
        >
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

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-evenly",
              paddingHorizontal: 20,
              paddingVertical: 30,
              width: "100%",
            }}
          >
            <TouchableOpacity
              onPress={() => handleFilterChange("ALL")}
              style={{
                padding: 10,
                paddingHorizontal: 20,
                borderRadius: 8,
                backgroundColor:
                  filterType === "ALL" ? Colors.primary000 : Colors.primary400,
              }}
            >
              <Text
                style={{
                  color: Colors.primary100,
                  fontFamily: FontFamily.interRegular,
                  fontWeight: "bold",
                  fontSize: FontSize.sizeSmall,
                }}
              >
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleFilterChange("SENT_BY")}
              style={{
                padding: 10,
                borderRadius: 8,
                backgroundColor:
                  filterType === "SENT_BY"
                    ? Colors.primary000
                    : Colors.primary400,
              }}
            >
              <Text
                style={{
                  color: Colors.primary100,
                  fontFamily: FontFamily.interRegular,
                  fontWeight: "bold",
                  fontSize: FontSize.sizeSmall,
                }}
              >
                {profileData[0]?.displayName}(Me)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleFilterChange("RECEIVED_BY")}
              style={{
                padding: 10,
                borderRadius: 8,
                backgroundColor:
                  filterType === "RECEIVED_BY"
                    ? Colors.primary000
                    : Colors.primary400,
              }}
            >
              <Text
                style={{
                  color: Colors.primary100,
                  fontFamily: FontFamily.interRegular,
                  fontWeight: "bold",
                  fontSize: FontSize.sizeSmall,
                }}
              >
                {patnerName}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ flex: 6 }}>
            <FlatList
              data={mediaItems}
              renderItem={renderMediaItem}
              keyExtractor={(item, index) => `media-${item.id || index}`}
              numColumns={numColumns}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={renderFooter}
              ListEmptyComponent={renderEmpty}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          </View>
        </View>
      </ImageBackground>

      <ImagePreviewModal
        visible={showPreview}
        url={
          selectedMedia
            ? "https://sb-datingapp.upviewtech.com/storage/v1/object/public/everfound/" +
              selectedMedia.message
            : ""
        }
        hideModal={() => setShowPreview(false)}
      />
    </>
  );
};

export default MediaGalleryScreen;
