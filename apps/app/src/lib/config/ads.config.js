// Monetag is the only ad network the app uses. The master switch (thirdPartyAdsEnabled) lives in @cbtpro/ads.
export const monetagConfig = {
  // Pages where Monetag should NOT load
  excludedRoutes: [
    "/study-simulator",
    "/simulator",
    "/auth", // also covers every /auth/* page (email, forgot/reset password)
  ]
};

export const zonesConfig = {
  dashboard: {
    enabled: true,
    zoneId: "12240437",
    scriptUrl: "https://n6wxm.com/vignette.min.js"
  }
}
