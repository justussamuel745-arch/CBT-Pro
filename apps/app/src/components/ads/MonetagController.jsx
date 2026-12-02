import { useEffect } from "react";
import { useLocation } from "react-router";

import { loadMonetag } from "@lib//utils/monetag";
import { monetagConfig, thirdPartyAdsEnabled } from "@lib/config/ads.config";
import { isCrawler } from "@lib/utils/isCrawler";

export default function MonetagController({ zoneConfig }) {
  const { pathname } = useLocation();

  const isExcluded = monetagConfig.excludedRoutes.some(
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
