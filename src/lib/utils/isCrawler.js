const CRAWLER_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|adsbot|apis-google|feedfetcher|facebookexternalhit|embedly|quora link preview|pinterest|whatsapp|telegram|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|python-requests|curl|wget|axios|node-fetch|go-http-client|scrapy|phantomjs|prerender|inspectiontool|googleother|google-/i;

let crawlerCache;

export function isCrawler() {
  if (typeof navigator === "undefined") return true; // no browser = no ads (SSR / prerender)
  if (crawlerCache !== undefined) return crawlerCache;

  crawlerCache =
    CRAWLER_PATTERN.test(navigator.userAgent || "") ||
    navigator.webdriver === true; // headless / automated browsers

  return crawlerCache;
}
