// Master switch for the third-party ad networks (Hilltop banners + Monetag vignette).
// false = none of them render or load anywhere. Set to true to turn them back on.
export const thirdPartyAdsEnabled = false;

export const monetagConfig = {
  // Pages where Monetag should NOT load
  excludedRoutes: [
    "/study-simulator",
    "/simulator",
    "/auth", // also covers every /auth/* page (email, forgot/reset password)
  ]
};

export const zonesConfig = {
  homePage: {
    enabled: true,
    zoneId: "12183678",
    scriptUrl: "https://n6wxm.com/vignette.min.js",
  },
  pastQuestionsPage: {
    enabled: true,
    zoneId: "12240380",
    scriptUrl: "https://n6wxm.com/vignette.min.js"
  },
  dashboard: {
    enabled: true,
    zoneId: "12240437",
    scriptUrl: "https://n6wxm.com/vignette.min.js"
  },
  sharedQuestionPage: {
    enabled: true,
    zoneId: "12303117",
    scriptUrl: "https://n6wxm.com/vignette.min.js"
  }
}

export const hilltopConfig = {
  homeTop: "\/\/juvenilechoice.com\/b.XjVFsvd\/GZlE0qY\/W\/ch\/_eBmc9RuAZPURlHk\/PMT\/cH1wOMTDQQ5dMNDhE\/tfNdzTUp5cNJDQkawANIQx",
  homeCenterOne: "\/\/juvenilechoice.com\/bzXrV.sIdHG\/lJ0fYMW\/cz\/reBmQ9eufZKU_lOkGPvT\/cq1jOnTCYR1VO\/D\/EntENBzSUs5XNOjfU\/4BNlQY",
  homeCenterTwo: "\/\/juvenilechoice.com\/b.XgVUsud\/G\/lf0\/YRW-co\/UeYmZ9\/uZZ\/UvlskFPSTjct1WO\/T\/cn0lM\/DcUytRN\/ztU\/5ANKzJQewhOoQt",
  homeBottom: "\/\/juvenilechoice.com\/bRX.Vfs\/dlGIl\/0\/YZWKcK\/zeMm\/9wu\/ZzU_lxkAP\/Tzch1YO\/TeUY1\/MEDrkTtlNqzQUI5ONUTnUzxrMZwI",
  publicPageSix: "\/\/juvenilechoice.com\/byXSVps_d.GblM0MY\/Wyc_\/CeImK9Hu\/Z\/UulSkLPlTIcL1sOmT\/cn5\/MNjBUqtJNbzyU\/5PN\/ztkpyVOJQQ",
  publicPageSeven: "\/\/juvenilechoice.com\/bUX\/VXs.dZGels0CY\/WecU\/selmn9auDZ\/U\/lLkJPcTOca1mORTwcr5\/Mbz\/cgtANRzCUP5LNVzFkR0WMHQ_"
}
