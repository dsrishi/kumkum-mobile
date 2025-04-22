import {
  Alert,
  Dimensions,
  Image,
  ImageBackground,
  Linking,
  Platform,
  ScrollView,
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
import { useGlobalContext } from "../../../context/globalStore";

const PremiumScreen: FC = () => {
  const skus = Platform.select({
    android: ["20250107"],
    ios: ["S20251002"],
  });
  const { currency } = useGlobalContext();
  const [loading, setLoading] = useState(false);
  const [subscriptions, setSubscriptions] = useState<RNIap.Subscription[]>([]);
  const [selectedTab, setSelectedTab] = useState("Premium");

  // useEffect(() => {
  //   let purchaseUpdateSubscription: any;
  //   let purchaseErrorSubscription: any;

  //   const initializeIAP = async () => {
  //     try {
  //       await RNIap.initConnection();
  //       await getProducts();

  //       purchaseUpdateSubscription = RNIap.purchaseUpdatedListener(
  //         async (purchase: RNIap.Purchase) => {
  //           try {
  //             const receipt = purchase.transactionReceipt;
  //             if (receipt) {
  //               await handlePurchaseCompletion(purchase);
  //             }
  //           } catch (error) {
  //             console.error("Purchase completion error:", error);
  //             Alert.alert("Error", "Failed to process purchase.");
  //           }
  //         }
  //       );

  //       purchaseErrorSubscription = RNIap.purchaseErrorListener(
  //         (error: RNIap.PurchaseError) => {
  //           console.error("Purchase error:", error);
  //           Alert.alert("Error", "Purchase failed. Please try again.");
  //         }
  //       );
  //     } catch (error) {
  //       console.error("IAP initialization error:", error);
  //       Alert.alert("Error", "Failed to initialize payments.");
  //     }
  //   };

  //   initializeIAP();

  //   return () => {
  //     if (purchaseUpdateSubscription) {
  //       purchaseUpdateSubscription.remove();
  //     }
  //     if (purchaseErrorSubscription) {
  //       purchaseErrorSubscription.remove();
  //     }
  //     RNIap.endConnection();
  //   };
  // }, []);

  useEffect(() => {
    let purchaseUpdateSubscription: any;
    let purchaseErrorSubscription: any;

    const initializeIAP = async () => {
      try {
        // Initialize connection
        await RNIap.initConnection();

        // Request products
        if (Platform.OS === "ios") {
          // For iOS, we need to validate the receipt with Apple's server
          await RNIap.clearTransactionIOS();
          const iosSubscription = await RNIap.getSubscriptions({
            skus: skus as string[],
          });
          console.log("iOS Subscriptions:", iosSubscription);
          setSubscriptions(iosSubscription);
        } else {
          const androidSubscription = await RNIap.getSubscriptions({
            skus: skus as string[],
          });
          console.log("Android Subscriptions:", androidSubscription);
          setSubscriptions(androidSubscription);
        }

        // Setup purchase listener
        purchaseUpdateSubscription = RNIap.purchaseUpdatedListener(
          async (purchase: RNIap.Purchase) => {
            const receipt = purchase.transactionReceipt;
            if (receipt) {
              try {
                // For iOS, validate receipt with Apple's server
                if (Platform.OS === "ios") {
                  const validateReceipt = await RNIap.validateReceiptIos({
                    receiptBody: {
                      "receipt-data": receipt,
                      password: "YOUR_SHARED_SECRET", // Add your shared secret from App Store Connect
                      "exclude-old-transactions": true,
                    },
                  });

                  if (validateReceipt.status === 0) {
                    await handlePurchaseCompletion(purchase);
                  }
                } else {
                  await handlePurchaseCompletion(purchase);
                }
              } catch (error) {
                console.error("Receipt validation error:", error);
                Alert.alert("Error", "Failed to validate purchase.");
              }
            }
          }
        );

        // Setup error listener
        purchaseErrorSubscription = RNIap.purchaseErrorListener(
          (error: RNIap.PurchaseError) => {
            console.error("Purchase error:", error);
            Alert.alert("Error", "Purchase failed. Please try again.");
          }
        );
      } catch (error) {
        console.error("IAP initialization error:", error);
        Alert.alert("Error", "Failed to initialize payments.");
      }
    };

    initializeIAP();

    return () => {
      if (purchaseUpdateSubscription) {
        purchaseUpdateSubscription.remove();
      }
      if (purchaseErrorSubscription) {
        purchaseErrorSubscription.remove();
      }
      RNIap.endConnection();
    };
  }, []);

  const handlePurchaseCompletion = async (purchase: RNIap.Purchase) => {
    try {
      const receipt = purchase.transactionReceipt;
      if (!receipt) return;

      // Validate receipt with your backend here
      // await validateReceiptWithBackend(receipt);

      await RNIap.finishTransaction({ purchase, isConsumable: false });
      await updatePremium(true);
      Alert.alert("Success", "Premium subscription activated!");
    } catch (error) {
      console.error("Purchase completion error:", error);
      Alert.alert("Error", "Failed to verify purchase.");
    }
  };

  const handlePurchase = async () => {
    if (loading) return;

    try {
      setLoading(true);
      if (!skus?.[0]) throw new Error("No product ID available");

      if (Platform.OS === "ios") {
        // For iOS, use requestSubscription instead of requestPurchase
        await RNIap.requestSubscription({
          sku: skus[0],
          andDangerouslyFinishTransactionAutomaticallyIOS: false, // Important for receipt validation
        });
      } else {
        await RNIap.requestSubscription({ sku: skus[0] });
      }
    } catch (error) {
      console.error("Purchase error:", error);
      Alert.alert("Error", "Failed to initiate purchase.");
    } finally {
      setLoading(false);
    }
  };

  // const handlePurchase = async () => {
  //   if (loading) return;

  //   try {
  //     setLoading(true);
  //     if (!skus?.[0]) throw new Error("No product ID available");

  //     if (Platform.OS === "ios") {
  //       await RNIap.requestPurchase({ sku: skus[0] });
  //     } else {
  //       await RNIap.requestSubscription({ sku: skus[0] });
  //     }
  //   } catch (error) {
  //     console.error("Purchase error:", error);
  //     Alert.alert("Error", "Failed to initiate purchase.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const restorePurchases = async () => {
    if (loading) return;

    try {
      setLoading(true);
      const purchases = await RNIap.getAvailablePurchases();

      if (purchases.length === 0) {
        Alert.alert("Info", "No purchases to restore.");
        return;
      }

      // Handle the most recent purchase
      const latestPurchase = purchases[purchases.length - 1];
      await handlePurchaseCompletion(latestPurchase);
    } catch (error) {
      console.error("Restore error:", error);
      Alert.alert("Error", "Failed to restore purchases.");
    } finally {
      setLoading(false);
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

  const { width, height } = Dimensions.get("screen");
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
          <View style={headingWrapper}>
            <Text style={heading}>
              💘 Over 1000 matches ready to connect with you!
            </Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          >
            <View>
              <View style={innerContainer}>
                {/* Tabs */}
                <View style={tabContainer}>
                  <TouchableOpacity
                    onPress={() => setSelectedTab("Free")}
                    style={[tab, selectedTab === "Free" && activeTab]}
                  >
                    <Text
                      style={selectedTab === "Free" ? activeText : inactiveText}
                    >
                      FREE 🆓
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setSelectedTab("Premium")}
                    style={[tab, selectedTab === "Premium" && activeTab]}
                  >
                    <Text
                      style={
                        selectedTab === "Premium" ? activeText : inactiveText
                      }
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
                        <IconF
                          name={"check"}
                          size={18}
                          color={Colors.secondary000}
                        />
                        <Text style={contentText}>
                          Unlimited Horoscope Matches
                        </Text>
                      </View>
                      <View style={contentTextItemWrapper}>
                        <IconF
                          name={"check"}
                          size={18}
                          color={Colors.secondary000}
                        />
                        <Text style={contentText}>
                          5 Daily Super Likes & 5 Daily Super Dislikes
                        </Text>
                      </View>
                      <View style={contentTextItemWrapper}>
                        <IconF
                          name={"check"}
                          size={18}
                          color={Colors.secondary000}
                        />
                        <Text style={contentText}>AI Bio Assistance</Text>
                      </View>
                      <View style={contentTextItemWrapper}>
                        <IconF
                          name={"check"}
                          size={18}
                          color={Colors.secondary000}
                        />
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
                          {/* <Text style={priceText}>{currency}</Text> */}
                          <Text style={priceText}>$24.99</Text>
                          <Text style={periodText}>Per Month</Text>
                        </View>
                        <View
                          style={{
                            alignItems: "center",
                            paddingTop: 15,
                            paddingRight: 10,
                          }}
                        >
                          <View style={{ width: "90%", paddingBottom: 10 }}>
                            <Text
                              style={{
                                color: Colors.primary300,
                                flexShrink: 1,
                              }}
                            >
                              By subscribing, you agree to{" "}
                              <Text
                              style={{
                               textDecorationLine: "underline",
                              }}
                                onPress={() => {
                                  Linking.openURL(
                                    "https://kumkum.ca/terms-page"
                                  );
                                }}
                              >
                                Terms of Service
                              </Text>{" "}
                              and{" "}
                              <Text
                              style={{
                                textDecorationLine: "underline",
                               }}
                                onPress={() => {
                                  Linking.openURL(
                                    "https://kumkum.ca/privacy-policy"
                                  );
                                }}
                              >
                                Privacy Policy
                              </Text>
                            </Text>
                          </View>

                          <TouchableOpacity
                            onPress={handlePurchase}
                            disabled={loading}
                            style={[premiumButton, loading && { opacity: 0.7 }]}
                          >
                            <Text style={buttonText}>
                              {loading ? "Processing..." : "Subscribe"}
                            </Text>
                          </TouchableOpacity>

                          {Platform.OS === "ios" && (
                            <TouchableOpacity
                              onPress={restorePurchases}
                              disabled={loading}
                             
                            >
                              <Text style={{ color: Colors.secondary000 }}>
                                Restore Purchases
                              </Text>
                            </TouchableOpacity>
                          )}
                        </View>
                      </View>
                    </View>
                  ) : (
                    <View>
                      <View style={{ paddingTop: 20 }} />
                      <View style={contentTextItemWrapper}>
                        <IconF
                          name={"check"}
                          size={18}
                          color={Colors.secondary000}
                        />
                        <Text style={contentText}>
                          2 Free Horoscope Matches
                        </Text>
                      </View>
                      <View style={contentTextItemWrapper}>
                        <IconF
                          name={"check"}
                          size={18}
                          color={Colors.secondary000}
                        />
                        <Text style={contentText}>
                          2 Daily Super Likes & 2 Daily Super Dislikes
                        </Text>
                      </View>
                      <View style={contentTextItemWrapper}>
                        <IconF
                          name={"check"}
                          size={18}
                          color={Colors.secondary000}
                        />
                        <Text style={contentText}>AI Bio Assistance</Text>
                      </View>
                      <View style={contentTextItemWrapper}>
                        <IconF
                          name={"check"}
                          size={18}
                          color={Colors.secondary000}
                        />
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
            </View>
          </ScrollView>

          <BottomNavigationBar screenName={BottomNavigationScreens.PREMIUM} />
        </View>
      </ImageBackground>
    </>
  );
};

export default PremiumScreen;
