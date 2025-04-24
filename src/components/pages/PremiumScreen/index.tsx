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
import Config from "react-native-config";

const PremiumScreen: FC = () => {
  // Use the same product ID as your production version for sandbox testing
  const skus = Platform.select({
    android: ["20250107"],
    ios: ["com.upview.upviewdatingapp.monthly"], // Use the exact same ID as your production product
  });
  const { currency } = useGlobalContext();
  const [loading, setLoading] = useState(false);
  const [subscriptions, setSubscriptions] = useState<RNIap.Subscription[]>([]);
  const [selectedTab, setSelectedTab] = useState("Premium");
  const [isPremiumActive, setIsPremiumActive] = useState(false);
  const [isSandboxTesting, setIsSandboxTesting] = useState(true); // Set to true for sandbox testing
  
  useEffect(() => {
    let purchaseUpdateSubscription: any;
    let purchaseErrorSubscription: any;

    const initializeIAP = async () => {
      try {
        // Initialize connection
        await RNIap.initConnection();
        console.log("IAP connection established");

        // Check if user already has an active subscription
        checkSubscriptionStatus();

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
            console.log("Purchase update received:", purchase);
            const receipt = purchase.transactionReceipt;
            if (receipt) {
              try {
                // For iOS, validate receipt with Apple's server
                if (Platform.OS === "ios") {
                  if (isSandboxTesting) {
                    // For sandbox testing, directly complete the purchase without validation
                    console.log("Sandbox testing mode: Skipping receipt validation");
                    await handlePurchaseCompletion(purchase);
                  } else {
                    const validateReceipt = await RNIap.validateReceiptIos({
                      receiptBody: {
                        "receipt-data": receipt,
                        // When testing in sandbox, we can skip validation or use a placeholder
                        password: Config.APP_STORE_SHARED_SECRET!, 
                        "exclude-old-transactions": true,
                      },
                    });

                    console.log("Receipt validation result:", validateReceipt);
                    
                    // Check if the receipt is valid (status 0 means success)
                    if (validateReceipt.status === 0) {
                      // Check latest receipt info for subscription status and expiration date
                      if (validateReceipt.latest_receipt_info && 
                          validateReceipt.latest_receipt_info.length > 0) {
                        const latestReceipt = validateReceipt.latest_receipt_info[0];
                        
                        // Check if subscription is still valid (not expired)
                        const expiresDateMs = Number(latestReceipt.expires_date_ms);
                        const now = Date.now();
                        
                        if (expiresDateMs > now) {
                          await handlePurchaseCompletion(purchase);
                        } else {
                          console.log("Subscription expired:", new Date(expiresDateMs).toISOString());
                          Alert.alert("Subscription Expired", "Your subscription has expired. Please renew to continue premium access.");
                        }
                      } else {
                        await handlePurchaseCompletion(purchase);
                      }
                    } else {
                      console.error("Invalid receipt", validateReceipt);
                      Alert.alert("Error", "Receipt validation failed. Please try again or contact support.");
                    }
                  }
                } else {
                  // For Android, we would normally verify with Google Play
                  // Since we're not using a backend, we'll directly process the purchase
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
            if (error.code !== 'E_USER_CANCELLED') {
              Alert.alert("Error", "Purchase failed. Please try again.");
            }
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

  const checkSubscriptionStatus = async () => {
    try {
      // Get available purchases
      const purchases = await RNIap.getAvailablePurchases();
      console.log("Available purchases:", purchases);
      
      if (purchases.length === 0) {
        setIsPremiumActive(false);
        return;
      }

      // Find the subscription purchase
      const subscription = purchases.find(
        purchase => purchase.productId === skus?.[0]
      );

      if (subscription) {
        console.log("Found subscription:", subscription);
        // For iOS, we need to validate the receipt
        if (Platform.OS === 'ios') {
          const receipt = subscription.transactionReceipt;
          if (receipt) {
            try {
              if (isSandboxTesting) {
                // For sandbox testing, assume the subscription is valid
                console.log("Sandbox testing mode: Assuming subscription is valid");
                await updatePremium(true);
                setIsPremiumActive(true);
              } else {
                const validateReceipt = await RNIap.validateReceiptIos({
                  receiptBody: {
                    "receipt-data": receipt,
                    password: Config.APP_STORE_SHARED_SECRET!, 
                    "exclude-old-transactions": true,
                  },
                });

                if (validateReceipt.status === 0 && 
                    validateReceipt.latest_receipt_info && 
                    validateReceipt.latest_receipt_info.length > 0) {
                      
                  const latestReceipt = validateReceipt.latest_receipt_info[0];
                  const expiresDateMs = Number(latestReceipt.expires_date_ms);
                  const now = Date.now();
                  
                  if (expiresDateMs > now) {
                    // Subscription is active
                    await updatePremium(true);
                    setIsPremiumActive(true);
                  } else {
                    // Subscription has expired
                    await updatePremium(false);
                    setIsPremiumActive(false);
                  }
                }
              }
            } catch (error) {
              console.error("Error validating existing receipt:", error);
              setIsPremiumActive(false);
            }
          }
        } else {
          // For Android, we should verify with Google Play
          // Since we're not using a backend, we'll assume it's valid
          // Note: In production, you should implement proper server-side validation
          await updatePremium(true);
          setIsPremiumActive(true);
        }
      } else {
        await updatePremium(false);
        setIsPremiumActive(false);
      }
    } catch (error) {
      console.error("Error checking subscription status:", error);
      setIsPremiumActive(false);
    }
  };

  const handlePurchaseCompletion = async (purchase: RNIap.Purchase) => {
    try {
      // Update subscription status in your app
      await updatePremium(true);
      setIsPremiumActive(true);
      
      // Finish the transaction
      await RNIap.finishTransaction({ purchase, isConsumable: false });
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
      if ((error as any).code !== 'E_USER_CANCELLED') {
        Alert.alert("Error", "Failed to initiate purchase.");
      }
    } finally {
      setLoading(false);
    }
  };

  const restorePurchases = async () => {
    if (loading) return;

    try {
      setLoading(true);
      const purchases = await RNIap.getAvailablePurchases();
      console.log("Purchases to restore:", purchases);

      if (purchases.length === 0) {
        Alert.alert("Info", "No purchases to restore.");
        return;
      }

      // For iOS, we need to validate the receipt
      if (Platform.OS === 'ios') {
        // Sort purchases by date (latest first)
        const sortedPurchases = purchases.sort((a, b) => 
          new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime()
        );
        
        // Find the subscription purchase
        const subscription = sortedPurchases.find(
          purchase => purchase.productId === skus?.[0]
        );

        if (subscription) {
          console.log("Found subscription to restore:", subscription);
          const receipt = subscription.transactionReceipt;
          if (receipt) {
            if (isSandboxTesting) {
              // For sandbox testing, assume the subscription is valid
              console.log("Sandbox testing mode: Assuming restored subscription is valid");
              await handlePurchaseCompletion(subscription);
            } else {
              const validateReceipt = await RNIap.validateReceiptIos({
                receiptBody: {
                  "receipt-data": receipt,
                  password: Config.APP_STORE_SHARED_SECRET!,
                  "exclude-old-transactions": true,
                },
              });

              if (validateReceipt.status === 0 && 
                  validateReceipt.latest_receipt_info && 
                  validateReceipt.latest_receipt_info.length > 0) {
                    
                const latestReceipt = validateReceipt.latest_receipt_info[0];
                const expiresDateMs = Number(latestReceipt.expires_date_ms);
                const now = Date.now();
                
                if (expiresDateMs > now) {
                  // Subscription is active
                  await handlePurchaseCompletion(subscription);
                } else {
                  // Subscription has expired
                  Alert.alert("Subscription Expired", "Your subscription has expired. Please renew to continue premium access.");
                }
              } else {
                Alert.alert("Restore Failed", "Unable to validate your subscription. Please contact support.");
              }
            }
          }
        } else {
          Alert.alert("Info", "No subscription found to restore.");
        }
      } else {
        // For Android, we would normally verify with Google Play
        // Since we're not using a backend, we'll directly process the purchase
        const subscription = purchases.find(
          purchase => purchase.productId === skus?.[0]
        );
        
        if (subscription) {
          await handlePurchaseCompletion(subscription);
        } else {
          Alert.alert("Info", "No subscription found to restore.");
        }
      }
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
