import { useEffect, useState } from "react";
import { fetchLocation } from "../helpers/LocationHelper/LocationHelper";
import { LocationType } from "../dataTypes";

const fetchCurrencyData = async (latitude: number, longitude: number) => {
  try {
    const geoResponse = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );
    const geoData = await geoResponse.json();
    const countryCode = geoData.countryCode;

    if (!countryCode) return { currency: "USD", locale: "en-US" };

    const response = await fetch(
      `https://restcountries.com/v3.1/alpha/${countryCode}`
    );
    const data = await response.json();

    if (!data || !data[0]) return { currency: "USD", locale: "en-US" };

    const currencyCode = Object.keys(data[0].currencies || {})[0] || "USD";
    const languageCode = Object.keys(data[0].languages || {})[0] || "en";
    const region = data[0].region || "US";

    return { currency: currencyCode, locale: `${languageCode}-${region}` };
  } catch (error) {
    console.error("Error fetching currency data:", error);
    return { currency: "USD", locale: "en-US" };
  }
};

const fetchCurrentLocation = async () => {
  try {
    const location: LocationType = (await fetchLocation()) as LocationType;
    return location?.coords || null;
  } catch (error) {
    console.error("Error fetching location:", error);
    return null;
  }
};

export const getFormattedPrice = async (amount: number) => {
  let currency = "USD";
  let locale = "en-US";
  let exchangeRate = 1;

  try {
    const coords = await fetchCurrentLocation();

    if (coords?.latitude && coords?.longitude) {
      const { currency: currencyCode, locale: localeCode } =
        await fetchCurrencyData(coords.latitude, coords.longitude);
      currency = currencyCode;
      locale = localeCode;

      // Fetch exchange rate (USD → Local Currency)
      const response = await fetch(
        `https://api.exchangerate-api.com/v4/latest/USD`
      );
      const data = await response.json();
      exchangeRate = data.rates[currency] || 1;
    }
  } catch (error) {
    console.error("Error initializing currency:", error);
  }

  const convertedAmount = amount * exchangeRate;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(convertedAmount);
};
