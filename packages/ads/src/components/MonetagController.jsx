import { useEffect } from "react";
import { useLocation } from "react-router";

import { loadMonetag } from "../utils/monetag.js";
import { thirdPartyAdsEnabled } from "../config/ads.switch.js";
import { isCrawler } from "../utils/isCrawler.js";

/* `excludedRoutes` lets each site list the pages where Monetag must NOT load. */
export default function MonetagController({ zoneConfig, excludedRoutes = [] }) {
  const { pathname } = useLocation();

  const isExcluded = excludedRoutes.some(
    route =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  useEffect(() => {
    if (!thirdPartyAdsEnabled || isExcluded || isCrawler()) return;

    loadMonetag(zoneConfig);
  }, [isExcluded]);

  return null;
}
