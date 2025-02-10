import {
  Alert,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useEffect, useState } from "react";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../constants";
import { Colors } from "../../../../globalStyles";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";
import * as RNIap from "react-native-iap";
import { updatePremium } from "../../../services/ProfileServices/ProfileService";

const PremiumScreen: FC = () => {
  const skus = ["20250107"]; // Replace with your product IDs
  const productId = "20250107"; // Replace with your product ID

  const ios_productIds = ["20250107"];
  // const [products, setProducts] = useState<RNIap.Subscription[]>([]);
  const [selectedTab, setSelectedTab] = useState("Premium");
  const [subscriptions, setSubscriptions] = useState<RNIap.Subscription[]>([]);
  const [products, setProducts] = useState<RNIap.Product[]>([]);
  const [purchase, setPurchase] = useState<RNIap.Purchase | null>(null);
  const [purchasedItems, setPurchasedItems] = useState<RNIap.Purchase[]>([]);

  useEffect(() => {
    const initIAP = async () => {
      try {
        await RNIap.initConnection();

        if (Platform.OS === "ios") {
          const ios_products = await RNIap.getProducts({
            skus: ios_productIds,
          });
          console.log("IOS:Product", products);
          setProducts(ios_products);
        } else {
          const products = await RNIap.getSubscriptions({ skus });
          console.log("Android:Product", products);
          setSubscriptions(products);
        }
      } catch (error) {
        console.error("Error initializing IAP:", error);
      }
    };

    initIAP();

    const purchaseUpdateSubscription = RNIap.purchaseUpdatedListener(
      (purchase) => {
        const receipt = purchase.transactionReceipt;
        if (receipt) {
          // Validate receipt with your server
          setPurchase(purchase);
          RNIap.finishTransaction({ purchase });
        }
      }
    );

    const purchaseErrorSubscription = RNIap.purchaseErrorListener((error) => {
      console.error("Purchase Error:", error);
      Alert.alert("Error", error.message);
    });

    return () => {
      purchaseUpdateSubscription.remove();
      purchaseErrorSubscription.remove();
      RNIap.endConnection();
    };
  }, []);

  const handlePurchase = async () => {
    try {
      if (Platform.OS === "ios") {
        const purchase_ios = await RNIap.requestPurchase({
          sku: ios_productIds[0],
        });
        console.log("IOS:purchase", purchase_ios);
      } else {
        const purchase_android = await RNIap.requestSubscription({
          sku: productId,
        });
        console.log("Android:purchase", purchase_android);
      }

      //await updatePremium(true);
    } catch (error) {
      console.error("Purchase Error:", error);
      Alert.alert("Error", "Failed to purchase subscription.");
    }
  };

  const restorePurchases = async () => {
    try {
      const restored = await RNIap.getAvailablePurchases();
      setPurchasedItems(restored);
      Alert.alert("Purchases Restored", "Your previous purchases have been restored.");
    } catch (error) {
      console.error("Restore Purchases Error:", error);
    }
  };
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    innerContainer,
    tabContainer,
    tab,
    activeTab,
    inactiveText,
    activeText,
    tabContentContainer,
    contentContainerView,
    contentTextItemWrapper,
    contentText,
    subscribeContentWrapper,
    iconText,
    priceText,
    periodText,
    premiumButton,
    buttonText,
  } = styles(selectedTab);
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
        <View style={headingWrapper}>
          <Text style={heading}>
            💘 Over 1000 matches ready to connect with you!
          </Text>
        </View>
        <View style={innerContainer}>
          {/* Tabs */}
          <View style={tabContainer}>
            <TouchableOpacity
              onPress={() => setSelectedTab("Free")}
              style={[tab, selectedTab === "Free" && activeTab]}
            >
              <Text style={selectedTab === "Free" ? activeText : inactiveText}>
                FREE 🆓
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSelectedTab("Premium")}
              style={[tab, selectedTab === "Premium" && activeTab]}
            >
              <Text
                style={selectedTab === "Premium" ? activeText : inactiveText}
              >
                PREMIUM 🌟
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={tabContentContainer}>
          <View style={contentContainerView}>
            {selectedTab === "Premium" ? (
              <View>
                <View style={{ paddingTop: 20 }} />
                <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>Unlimited Horoscope Matches</Text>
                </View>
                <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>
                    5 Daily Super Likes & 5 Daily Super Dislikes
                  </Text>
                </View>
                <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>AI Bio Assistance</Text>
                </View>
                <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>
                    Unlimited Chats with Mutual Matches
                  </Text>
                </View>
                {/* <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>Undo Last Swipe if accidental</Text>
                </View> */}
                <View style={subscribeContentWrapper}>
                  <View
                    style={{
                      alignSelf: "center",
                      justifyContent: "center",
                      paddingLeft: 10,
                    }}
                  >
                    <Text style={iconText}>🌟</Text>
                    <Text style={priceText}>Rs. 6999</Text>
                    <Text style={periodText}>Per Month</Text>
                  </View>
                  <View
                    style={{
                      alignItems: "center",
                      paddingTop: 15,
                      paddingRight: 10,
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => handlePurchase()}
                      style={premiumButton}
                    >
                      <Text style={buttonText}>Subscribe</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ) : (
              <View>
                <View style={{ paddingTop: 20 }} />
                <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>2 Free Horoscope Matches</Text>
                </View>
                <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>
                    2 Daily Super Likes & 2 Daily Super Dislikes
                  </Text>
                </View>
                <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>AI Bio Assistance</Text>
                </View>
                <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>
                    Unlimited Chats with Mutual Matches
                  </Text>
                </View>
                {/* <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>Undo Last Swipe if accidental</Text>
                </View> */}
                <View
                  style={{
                    alignItems: "center",
                    paddingTop: 20,
                    paddingBottom: 20,
                  }}
                ></View>
              </View>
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
          <BottomNavigationBar screenName={BottomNavigationScreens.PREMIUM} />
        </View>
      </View>
    </View>
  );
};

export default PremiumScreen;
