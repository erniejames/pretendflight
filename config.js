/* DaydreamAir settings.
   GOOGLE ADS: paste your AdSense publisher id and ad-unit slot ids below.
   Leave ADSENSE_CLIENT empty and neutral placeholder boxes are shown instead.
   (Create the ids at https://adsense.google.com -> Ads -> By ad unit.)  */
window.DAYDREAM = {
  ADSENSE_CLIENT: '',            // e.g. 'ca-pub-1234567890123456'
  ADSENSE_SLOTS: {
    banner: '',                  // e.g. '1111111111'  (horizontal banner)
    side: '',                    // e.g. '2222222222'  (rectangle / sidebar)
    movie: '',                   // optional: ad unit for the in-flight movie ad break (uses 'side' if empty)
  },
  // The map is built in (works offline). Optionally paste a tile-provider URL for a street-level map.
  // e.g. MapTiler / Stadia / Mapbox. Leave empty to use the built-in world map.
  MAP_TILE_URL: '',
  // Optional tip jar link (Buy Me a Coffee, Ko-fi, PayPal.me ...). Leave empty to hide the button.
  TIP_URL: '',
  AD_BREAK_SECONDS: 5,           // length of the ad before an in-flight movie (skippable after 3s)
  TOAST_FIRST_SECONDS: 20,       // first "someone just booked" popup
  TOAST_MIN_SECONDS: 45,         // gap between popups
  TOAST_MAX_SECONDS: 90,
};
