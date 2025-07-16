import {
  Alert,
  Dimensions,
  ImageBackground,
  Linking,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../constants";
import { Colors, FontSize, LineHeight } from "../../../../globalStyles";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";
import * as RNIap from "react-native-iap";
import { updatePremium } from "../../../services/ProfileServices/ProfileService";
import EnvConfig from "../../../utils/EnvConfig";

// Define purchase environments
enum PurchaseEnvironment {
  LOCAL_TESTING = 'LOCAL_TESTING',   // StoreKit local testing in Xcode
  SANDBOX = 'SANDBOX',               // App Store Connect Sandbox
  PRODUCTION = 'PRODUCTION',         // Production App Store
}

const PremiumScreen: FC = () => {
  // Use the exact product ID as shown in App Store Connect and StoreKit Configuration
  const skus = Platform.select({
    android: ["20250107"],
    ios: ["com.upview.upviewdatingapp.premium"], // Matches both App Store Connect & StoreKit Configuration
  });

  const [loading, setLoading] = useState(false);
  const [subscriptions, setSubscriptions] = useState<RNIap.Subscription[]>([]);
  const [selectedTab, setSelectedTab] = useState("Premium");
  const [isPremiumActive, setIsPremiumActive] = useState(false);
  
   const _dev = __DEV__;
  // Determine the current environment
  const [purchaseEnvironment, setPurchaseEnvironment] = useState<PurchaseEnvironment>(() => {
    // Try to load the saved environment first, otherwise use the default based on __DEV__
    const savedEnvFromMemory = AsyncStorage.getItem('purchase_environment');
    if (_dev && savedEnvFromMemory instanceof Promise) {
      // Return a default value while the promise is resolving
      return PurchaseEnvironment.LOCAL_TESTING;
    }
    return _dev ? PurchaseEnvironment.LOCAL_TESTING : PurchaseEnvironment.PRODUCTION;
  });
  
  // Force a full IAP reconnection when environment changes
  const reconnectIAP = async (newEnvironment: PurchaseEnvironment) => {
    try {
      console.log(`🔄 Reconnecting IAP in environment: ${newEnvironment}`);
      // First end any existing connection
      await RNIap.endConnection();
      
      // For iOS, ensure we clear everything when switching environments
      if (Platform.OS === "ios") {
        // Clear all cached products and transactions first
        await RNIap.clearProductsIOS();
        await RNIap.clearTransactionIOS();
        
        // When switching to non-local environments, we need to take extra steps
        // to ensure StoreKit testing is completely disabled
        if (newEnvironment !== PurchaseEnvironment.LOCAL_TESTING) {
          console.log("🚫 Explicitly disabling StoreKit test mode");
          
          // Store a flag to indicate we're explicitly NOT using StoreKit testing
          await AsyncStorage.setItem('storekit_test_disabled', 'true');
          
          // On iOS, we need to add a small delay after clearing transactions
          // to ensure the system recognizes the change before reconnection
          await new Promise(resolve => setTimeout(resolve, 300));
        } else {
          // Remove the flag when switching back to LOCAL_TESTING
          await AsyncStorage.removeItem('storekit_test_disabled');
        }
      }
      
      // Now initialize a new connection after environment preparation
      await RNIap.initConnection();
      
      // Now set the environment state
      setPurchaseEnvironment(newEnvironment);
      // Store this preference
      await AsyncStorage.setItem('purchase_environment', newEnvironment);
      
      console.log(`✅ IAP reconnected in environment: ${newEnvironment}`);
    } catch (error) {
      console.error('Error reconnecting IAP:', error);
    }
  };

  useEffect(() => {
    let purchaseUpdateSubscription: any;
    let purchaseErrorSubscription: any;

    const initializeIAP = async () => {
      try {
        // Check if StoreKit test mode should be disabled (for SANDBOX or PRODUCTION)
        if (Platform.OS === "ios") {
          const storeKitTestDisabled = await AsyncStorage.getItem('storekit_test_disabled');
          if (storeKitTestDisabled === 'true' && purchaseEnvironment !== PurchaseEnvironment.LOCAL_TESTING) {
            console.log("🔄 StoreKit: Testing mode EXPLICITLY disabled, using real App Store");
          }
        }
        
        // Initialize connection - fixed to match the react-native-iap API
        await RNIap.initConnection();
        console.log("🔄 StoreKit: IAP connection initialized");

        if (purchaseEnvironment === PurchaseEnvironment.LOCAL_TESTING && Platform.OS === "ios") {
          console.log("🧪 StoreKit: Testing mode ENABLED");
          // Enable StoreKit testing if we're in test mode
          await RNIap.clearProductsIOS();
          await RNIap.clearTransactionIOS();
        } else if (Platform.OS === "ios") {
          // In non-testing modes, ensure we don't use StoreKit testing
          console.log(`🔄 StoreKit: Using ${purchaseEnvironment} environment`);
          // Ensure we're using proper environment for IAP
          await RNIap.clearProductsIOS();
          await RNIap.clearTransactionIOS();
        }
        
        console.log(
          "📱 StoreKit: Running on",
          Platform.OS,
          "| Environment:",
          purchaseEnvironment
        );
        console.log("🆔 StoreKit: Using product ID:", skus?.[0]);

        // Check if user already has an active subscription
        checkSubscriptionStatus();

        // Request products
        if (Platform.OS === "ios") {
          // Clear transactions first (important for testing)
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
                  if (purchaseEnvironment === PurchaseEnvironment.LOCAL_TESTING) {
                    // In StoreKit testing mode, we can skip receipt validation
                    console.log(
                      "StoreKit testing mode: Skipping receipt validation"
                    );
                    await handlePurchaseCompletion(purchase);
                  } else {
                    const validateReceipt = await RNIap.validateReceiptIos({
                      receiptBody: {
                        "receipt-data": receipt,
                        password: EnvConfig.APP_STORE_SHARED_SECRET,
                        "exclude-old-transactions": true,
                      },
                      // Use sandbox environment if not in production
                      isTest: purchaseEnvironment !== PurchaseEnvironment.PRODUCTION,
                    });

                    console.log("Receipt validation result:", validateReceipt);

                    // Check if the receipt is valid (status 0 means success)
                    if (validateReceipt.status === 0) {
                      // Check latest receipt info for subscription status and expiration date
                      if (
                        validateReceipt.latest_receipt_info &&
                        validateReceipt.latest_receipt_info.length > 0
                      ) {
                        const latestReceipt =
                          validateReceipt.latest_receipt_info[0];

                        // Check if subscription is still valid (not expired)
                        const expiresDateMs = Number(
                          latestReceipt.expires_date_ms
                        );
                        const now = Date.now();

                        if (expiresDateMs > now) {
                          await handlePurchaseCompletion(purchase);
                        } else {
                          console.log(
                            "Subscription expired:",
                            new Date(expiresDateMs).toISOString()
                          );
                          Alert.alert(
                            "Subscription Expired",
                            "Your subscription has expired. Please renew to continue premium access."
                          );
                        }
                      } else {
                        await handlePurchaseCompletion(purchase);
                      }
                    }else if (validateReceipt.status === 21007){
                       const validateReceipt = await RNIap.validateReceiptIos({
                        receiptBody: {
                          "receipt-data": receipt,
                          password: EnvConfig.APP_STORE_SHARED_SECRET!,
                          "exclude-old-transactions": true,
                        },
                        isTest: true,
                      });

                      if (validateReceipt.status === 0) {
                      // Check latest receipt info for subscription status and expiration date
                      if (
                        validateReceipt.latest_receipt_info &&
                        validateReceipt.latest_receipt_info.length > 0
                      ) {
                        const latestReceipt =
                          validateReceipt.latest_receipt_info[0];

                        // Check if subscription is still valid (not expired)
                        const expiresDateMs = Number(
                          latestReceipt.expires_date_ms
                        );
                        const now = Date.now();

                        if (expiresDateMs > now) {
                          await handlePurchaseCompletion(purchase);
                        } else {
                          console.log(
                            "Subscription expired:",
                            new Date(expiresDateMs).toISOString()
                          );
                          Alert.alert(
                            "Subscription Expired",
                            "Your subscription has expired. Please renew to continue premium access."
                          );
                        }
                      } else {
                        await handlePurchaseCompletion(purchase);
                      }
                    }
                  }
                  else {
                      console.error("Invalid receipt", validateReceipt);
                      Alert.alert(
                        "Error",
                        "Receipt validation failed. Please try again or contact support."
                      );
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
            if (error.code !== "E_USER_CANCELLED") {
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
  }, [purchaseEnvironment]);

  const checkSubscriptionStatus = async () => {
    try {
      // Get available purchases
      const purchases = await RNIap.getAvailablePurchases();
      console.log("Available purchases:", purchases);

      // For StoreKit testing, we need a special handling if purchases array is empty
      if (
        purchases.length === 0 &&
        purchaseEnvironment === PurchaseEnvironment.LOCAL_TESTING &&
        Platform.OS === "ios"
      ) {
        console.log(
          "🧪 Storekit testing: No purchases found, checking for pending purchases"
        );

        // In StoreKit testing mode, we can check if we have a pending transaction
        try {
          // For StoreKit testing, we can use a workaround to get the current status
          // Check if there's any pending transaction
          const pendingPurchases = await RNIap.getPendingPurchasesIOS();
          console.log("Pending purchases:", pendingPurchases);

          if (pendingPurchases && pendingPurchases.length > 0) {
            console.log(
              "🧪 Found pending purchases in test mode, may be active subscription"
            );
            // If we have pending transactions that match our product ID, assume premium is active
            const hasSubscription = pendingPurchases.some(
              (purchase) => purchase.productId === skus?.[0]
            );

            if (hasSubscription) {
              console.log(
                "🧪 StoreKit testing: Found matching subscription in pending purchases"
              );
              await updatePremium(true);
              setIsPremiumActive(true);
              return;
            }
          }

          // If we're in StoreKit testing mode but haven't returned yet, let's check
          // if the user has manually marked themselves premium through the Transaction Manager
          const isTestingActive = await AsyncStorage.getItem(
            "storekit_test_premium"
          );
          if (isTestingActive === "true") {
            console.log("🧪 StoreKit testing: Manual override active");
            await updatePremium(true);
            setIsPremiumActive(true);
            return;
          }
        } catch (pendingError) {
          console.error("Error checking pending purchases:", pendingError);
        }
      }

      if (purchases.length === 0) {
        setIsPremiumActive(false);
        return;
      }

      // Find the subscription purchase
      const subscription = purchases.find(
        (purchase) => purchase.productId === skus?.[0]
      );

      if (subscription) {
        console.log("Found subscription:", subscription);
        // For iOS, we need to validate the receipt
        if (Platform.OS === "ios") {
          const receipt = subscription.transactionReceipt;
          if (receipt) {
            try {
              if (purchaseEnvironment === PurchaseEnvironment.LOCAL_TESTING) {
                // For StoreKit testing, assume the subscription is valid
                console.log(
                  "StoreKit testing mode: Assuming subscription is valid"
                );
                await updatePremium(true);
                setIsPremiumActive(true);
              } else {
                const validateReceipt = await RNIap.validateReceiptIos({
                  receiptBody: {
                    "receipt-data": receipt,
                    password: EnvConfig.APP_STORE_SHARED_SECRET,
                    "exclude-old-transactions": true,
                  },
                });

                if (
                  validateReceipt.status === 0 &&
                  validateReceipt.latest_receipt_info &&
                  validateReceipt.latest_receipt_info.length > 0
                ) {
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
                }else if (validateReceipt.status === 21007) {
                  // If we get 21007, it means we need to validate in sandbox mode
                  const validateReceipt = await RNIap.validateReceiptIos({
                    receiptBody: {
                      "receipt-data": receipt,
                      password: EnvConfig.APP_STORE_SHARED_SECRET!,
                      "exclude-old-transactions": true,
                    },
                    isTest: true,
                  });

                  if (
                    validateReceipt.status === 0 &&
                    validateReceipt.latest_receipt_info &&
                    validateReceipt.latest_receipt_info.length > 0
                  ) {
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
                  } else {
                    console.error("Invalid receipt", validateReceipt);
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

      console.log(`🧪 Making purchase request in environment: ${purchaseEnvironment}`);
      
      // Double-check current environment before making the purchase
      const currentEnv = purchaseEnvironment;
      
      if (Platform.OS === "ios") {
        console.log(`Using environment settings: ${currentEnv === PurchaseEnvironment.PRODUCTION ? 'PRODUCTION' : currentEnv === PurchaseEnvironment.SANDBOX ? 'SANDBOX' : 'LOCAL_TESTING'}`);
        
        // iOS specific environment setup
        if (currentEnv === PurchaseEnvironment.LOCAL_TESTING) {
          console.log("🧪 Using StoreKit local testing configuration");
          // For StoreKit local testing
          await RNIap.requestSubscription({
            sku: skus[0],
            andDangerouslyFinishTransactionAutomaticallyIOS: false, // We want to control finishing
          });
        } else if (currentEnv === PurchaseEnvironment.SANDBOX) {
          console.log("🧪 Using App Store Sandbox environment");
          // For App Store Sandbox environment - force sandbox mode
          await RNIap.clearTransactionIOS(); // Clear any pending transactions
          await RNIap.requestSubscription({
            sku: skus[0],
            andDangerouslyFinishTransactionAutomaticallyIOS: false,
          });
        } else {
          console.log("🧪 Using Production App Store environment");
          // Production mode
          await RNIap.requestSubscription({
            sku: skus[0],
            andDangerouslyFinishTransactionAutomaticallyIOS: true, // Auto-finish in production
          });        }
      } else {
        // Android purchase request needs subscriptionOffers for Google Play Billing v5+
        if (subscriptions && subscriptions.length > 0) {
          const subscription = subscriptions[0] as any; // Cast to any to access subscriptionOffers
          // Make sure we have subscriptionOfferDetails (Google Play Billing v5 naming)
          if (subscription.subscriptionOfferDetails && subscription.subscriptionOfferDetails.length > 0) {
            console.log("🧪 Making Android purchase with subscriptionOfferDetails");
            const offerToken = subscription.subscriptionOfferDetails[0].offerToken;
            await RNIap.requestSubscription({
              sku: skus[0],
              subscriptionOffers: [{ sku: skus[0], offerToken }]
            });          } else {
            // If we can't find subscriptionOfferDetails, try to fall back to the legacy method
            console.log("⚠️ No subscriptionOfferDetails found, trying legacy purchase method");
            try {
              // Try the legacy method as fallback
              await RNIap.requestSubscription({ sku: skus[0] });
            } catch (fallbackError) {
              console.error("Legacy purchase method also failed:", fallbackError);
              Alert.alert("Error", "Unable to initiate subscription purchase. Please try again later.");
            }
          }
        } else {
          console.error("Error: No subscription products loaded");
          Alert.alert("Error", "Subscription products could not be loaded. Please try again later.");
        }
      }
    } catch (error) {
      console.error("Purchase error:", error);
      if ((error as any).code !== "E_USER_CANCELLED") {
        Alert.alert("Error", "Failed to initiate purchase.");
      }
    } finally {
      setLoading(false);
    }
  };

  // New function to handle unsubscribe action
  const handleUnsubscribe = async () => {
    if (loading) return;

    try {
      setLoading(true);

      // For StoreKit testing, we can manage cancellation
      if (purchaseEnvironment === PurchaseEnvironment.LOCAL_TESTING && Platform.OS === "ios") {
        // In testing mode, we can just update the UI state and show alert
        // Note: In StoreKit testing, the actual cancellation would be done through the StoreKit Transaction Manager
        console.log("🧪 StoreKit: Simulating subscription cancellation");

        Alert.alert(
          "Subscription Cancelled",
          "Your subscription has been cancelled. You will continue to have premium access until the current billing period ends.",
          [
            {
              text: "OK",
              onPress: async () => {
                // Note: In a real app with a backend, you'd want to store that the subscription was canceled
                // but is still active until expiration. Here we'll just log it.
                console.log(
                  "Subscription cancelled but still active until expiry date"
                );

                // We DON'T set updatePremium(false) here because the subscription is still valid until expiry
                // Premium access should only be revoked when the subscription actually expires

                // For testing purposes, you could modify the Transaction Manager's settings
                // to disable auto-renewal and then force the expiration by changing the system date

                // When Xcode StoreKit Transaction Manager shows it's expired,
                // then checkSubscriptionStatus() would set isPremiumActive to false

                // This will update the UI to reflect that the user has canceled but still has access
                // Note: In a real app, you might want a separate state for "Canceled but Active"
              },
            },
          ]
        );
      } else {
        // Ask for confirmation before directing to manage subscriptions
        Alert.alert(
          "Manage Subscription",
          "You'll be redirected to manage your subscription. Your premium benefits will continue until the end of your billing period.",
          [
            {
              text: "Cancel",
              style: "cancel",
            },
            {
              text: "Continue",
              onPress: () => {
                // In production, we direct users to manage subscriptions in App/Play Store
                if (Platform.OS === "ios") {
                  // Open iOS subscription management
                  Linking.openURL(
                    "https://apps.apple.com/account/subscriptions"
                  );
                } else {
                  // Open Google Play subscription management
                  Linking.openURL(
                    "https://play.google.com/store/account/subscriptions"
                  );
                }
              },
            },
          ]
        );
      }
    } catch (error) {
      console.error("Unsubscribe error:", error);
      Alert.alert("Error", "Failed to process your request.");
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
      if (Platform.OS === "ios") {
        // Sort purchases by date (latest first)
        const sortedPurchases = purchases.sort(
          (a, b) =>
            new Date(b.transactionDate).getTime() -
            new Date(a.transactionDate).getTime()
        );

        // Find the subscription purchase
        const subscription = sortedPurchases.find(
          (purchase) => purchase.productId === skus?.[0]
        );

        if (subscription) {
          console.log("Found subscription to restore:", subscription);
          const receipt = subscription.transactionReceipt;
          if (receipt) {
            if (purchaseEnvironment === PurchaseEnvironment.LOCAL_TESTING) {
              // For StoreKit testing, assume the subscription is valid
              console.log(
                "StoreKit testing mode: Assuming restored subscription is valid"
              );
              await handlePurchaseCompletion(subscription);
            } else {
              const validateReceipt = await RNIap.validateReceiptIos({
                receiptBody: {
                  "receipt-data": receipt,
                  password: EnvConfig.APP_STORE_SHARED_SECRET,
                  "exclude-old-transactions": true,
                },
                // Use sandbox environment if not in production
                isTest: purchaseEnvironment !== PurchaseEnvironment.PRODUCTION,
              });

              if (
                validateReceipt.status === 0 &&
                validateReceipt.latest_receipt_info &&
                validateReceipt.latest_receipt_info.length > 0
              ) {
                const latestReceipt = validateReceipt.latest_receipt_info[0];
                const expiresDateMs = Number(latestReceipt.expires_date_ms);
                const now = Date.now();

                if (expiresDateMs > now) {
                  // Subscription is active
                  await handlePurchaseCompletion(subscription);
                } else {
                  // Subscription has expired
                  Alert.alert(
                    "Subscription Expired",
                    "Your subscription has expired. Please renew to continue premium access."
                  );
                }
              }else if (validateReceipt.status === 21007) {
                const validateReceipt = await RNIap.validateReceiptIos({
                  receiptBody: {
                    "receipt-data": receipt,
                    password: EnvConfig.APP_STORE_SHARED_SECRET!,
                    "exclude-old-transactions": true,
                  },
                  isTest: true,
                });

                if (
                validateReceipt.status === 0 &&
                validateReceipt.latest_receipt_info &&
                validateReceipt.latest_receipt_info.length > 0
              ) {
                const latestReceipt = validateReceipt.latest_receipt_info[0];
                const expiresDateMs = Number(latestReceipt.expires_date_ms);
                const now = Date.now();

                if (expiresDateMs > now) {
                  // Subscription is active
                  await handlePurchaseCompletion(subscription);
                } else {
                  // Subscription has expired
                  Alert.alert(
                    "Subscription Expired",
                    "Your subscription has expired. Please renew to continue premium access."
                  );
                }
              }else{
                Alert.alert(
                  "Restore Failed",
                  "Unable to validate your subscription. Please contact support."
                );
              }
            }
              else {
                Alert.alert(
                  "Restore Failed",
                  "Unable to validate your subscription. Please contact support."
                );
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
          (purchase) => purchase.productId === skus?.[0]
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

  // Add a more sophisticated environment toggle function that rotates through all environments
  const cycleEnvironment = async () => {
    if (_dev) {
      // Determine the next environment
      let nextEnvironment: PurchaseEnvironment;
      switch (purchaseEnvironment) {
        case PurchaseEnvironment.LOCAL_TESTING:
          nextEnvironment = PurchaseEnvironment.SANDBOX;
          break;
        case PurchaseEnvironment.SANDBOX:
          nextEnvironment = PurchaseEnvironment.PRODUCTION;
          break;
        default:
          nextEnvironment = PurchaseEnvironment.LOCAL_TESTING;
      }
      
      // Show alert about the change
      Alert.alert(
        "Purchase Environment Changed",
        `Switching to ${nextEnvironment}...`,
        [
          {
            text: "OK",
            onPress: async () => {
              // Reconnect IAP with the new environment
              await reconnectIAP(nextEnvironment);
              
              // Wait a moment then check subscription status
              setTimeout(checkSubscriptionStatus, 500);
            }
          }
        ]
      );
    }
  };
  
  // Load saved environment preference
  useEffect(() => {
    if (_dev) {
      AsyncStorage.getItem('purchase_environment').then(env => {
        if (env && Object.values(PurchaseEnvironment).includes(env as PurchaseEnvironment)) {
          setPurchaseEnvironment(env as PurchaseEnvironment);
          console.log(`🧪 Loaded purchase environment: ${env}`);
        }
      });
    }
  }, []);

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
            <Text style={[heading,{
               fontSize: height > 800 ? FontSize.sizeLarge : FontSize.sizeMedium,
               lineHeight: height > 800 ? LineHeight.lineHeightMediumLarge : LineHeight.lineHeightSmall,
            }]}>
              💘 Over 1000 matches ready to connect with you!
            </Text>
            {/* Show environment toggle in dev mode */}
            {_dev && (
              <>
                <TouchableOpacity onPress={cycleEnvironment} style={{ marginTop: 5 }}>
                  <Text style={{ color: Colors.secondary000, fontSize: 12 }}>
                    Environment: {purchaseEnvironment === PurchaseEnvironment.LOCAL_TESTING 
                      ? 'LOCAL TESTING' 
                      : purchaseEnvironment === PurchaseEnvironment.SANDBOX 
                        ? 'SANDBOX' 
                        : 'PRODUCTION'}
                  </Text>
                </TouchableOpacity>
              </>
            )}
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
                <View style={[contentContainerView,{
                  height: height > 800 ? height * 0.45 : height * 0.6,
                }]}>
                  {selectedTab === "Premium" ? (
                    <View style={{
                      flex: 1,
                      justifyContent: "flex-end",
                      alignItems: "flex-start",
                    }}>
                      <View style={
                        {
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "flex-start",
                        }
                      }>
                     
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
                      </View>
                      
                      {/* <View style={contentTextItemWrapper}>
                  <IconF name={"check"} size={18} color={Colors.secondary000} />
                  <Text style={contentText}>Undo Last Swipe if accidental</Text>
                </View> */}
                      <View style={subscribeContentWrapper}>
                        {/* Price information section */}
                        <View
                          style={{
                            flex: 1,
                            justifyContent: "center",
                            alignItems: "center",
                            paddingVertical: 10,
                          }}
                        >
                          <Text style={[iconText,{
                             fontSize: height > 800 ? 32 : 28,
                          }]}>🌟</Text>
                          <Text style={[priceText,{
                            fontSize: height > 800 ? FontSize.sizeMediumLarge : FontSize.sizeMedium,
                          }]}>
                            {subscriptions && subscriptions.length > 0 
                              ? (subscriptions[0] as any)?.localizedPrice || "$24.99"
                              : "$24.99"}
                          </Text>
                          <Text style={[periodText,{
                             fontSize: FontSize.sizeXS,
                             fontWeight: "400",
                          }]}>Per Month</Text>
                        </View>
                        
                        {/* Subscribe button section */}
                        <View
                          style={{
                            flex: 2,
                            justifyContent: "center",
                            alignItems: "center",
                            paddingHorizontal: 10,
                          }}
                        >
                          <View style={{ width: "100%", marginBottom: 15 }}>
                            <Text
                              style={{
                                color: Colors.primary300,
                                textAlign: "center",
                                fontSize: FontSize.sizeXS,
                              }}
                            >
                              By subscribing, you agree to{" "}
                              <Text
                                style={{
                                  textDecorationLine: "underline",
                                  fontWeight: "500",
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
                                  fontWeight: "500",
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
                            onPress={
                              isPremiumActive
                                ? handleUnsubscribe
                                : handlePurchase
                            }
                            disabled={loading}
                            style={[
                              premiumButton, 
                              loading && { opacity: 0.7 },
                              { width: "80%", paddingVertical: height > 800 ? 12 : 8 }
                            ]}
                          >
                            <Text style={[buttonText, { fontSize: height > 800 ? FontSize.sizeSmall : FontSize.sizeXS }]}>
                              {loading
                                ? "Processing..."
                                : isPremiumActive
                                  ? "Unsubscribe"
                                  : "Subscribe"}
                              {purchaseEnvironment === PurchaseEnvironment.LOCAL_TESTING && _dev && " (Test Mode)"}
                            </Text>
                          </TouchableOpacity>

                          {/* Restore Purchase button */}
                          {Platform.OS === "ios" && (
                            <TouchableOpacity
                              onPress={restorePurchases}
                              disabled={loading}
                              style={{ justifyContent: "center", alignItems: "center" }}
                            >
                              <Text style={{ 
                                color: Colors.secondary000,
                                fontSize: FontSize.sizeXS,
                              }}>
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

          {/* <BottomNavigationBar screenName={BottomNavigationScreens.PREMIUM} /> */}
        </View>
      </ImageBackground>
    </>
  );
};

export default PremiumScreen;
