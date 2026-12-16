# Google Ad Manager and Google AdMob

**Google Ad Manager** and **Google AdMob** are two of the ad networks that belong to [Kodular Monetize](../monetization.md). You use them with ad units from your own Google account, so there is no intermediary between you and the ad network.

!!! info "Kodular Monetize"
    These components require **Kodular Monetize** to be activated. See the [Monetize guide](../monetization.md).

## Components

Both networks offer the same six components:

| Format | Google Ad Manager | Google AdMob |
|:--|:--|:--|
| App Open | [Ad Manager App Open](../../components/monetization/advertising/google-ad-manager-app-open.md) | [AdMob App Open](../../components/monetization/advertising/google-admob-app-open.md) |
| Banner | [Ad Manager Banner](../../components/monetization/advertising/google-ad-manager-banner.md) | [AdMob Banner](../../components/monetization/advertising/google-admob-banner.md) |
| Interstitial | [Ad Manager Interstitial](../../components/monetization/advertising/google-ad-manager-interstitial.md) | [AdMob Interstitial](../../components/monetization/advertising/google-admob-interstitial.md) |
| Native ad | [Ad Manager Native Ad Layout](../../components/monetization/advertising/google-ad-manager-native-ad-layout.md) | [AdMob Native Ad Layout](../../components/monetization/advertising/google-admob-native-ad-layout.md) |
| Rewarded | [Ad Manager Rewarded](../../components/monetization/advertising/google-ad-manager-rewarded.md) | [AdMob Rewarded](../../components/monetization/advertising/google-admob-rewarded.md) |
| Rewarded interstitial | [Ad Manager Rewarded Interstitial](../../components/monetization/advertising/google-ad-manager-rewarded-interstitial.md) | [AdMob Rewarded Interstitial](../../components/monetization/advertising/google-admob-rewarded-interstitial.md) |

## Setting up a component

1. **Google Ads App ID.** In Kodular Creator, open _Project settings > Monetization_ and enter the app ID of your app in Google Ad Manager or AdMob. A project that uses one of these components cannot be built without it.
2. **Ad Unit Id.** Set this property of the component to the ID of an ad unit you created in your account.
3. **Test Mode.** Turn it on while you develop. The component then requests test ads instead of real ones. Test Mode is always on in the Companion.

## Two more things to arrange

Ad units from Google need two things outside Kodular Creator:

* **app-ads.txt.** Google uses this file to establish who owns your app. Each network has its own way to create and check it:
    * Google Ad Manager: [Set up app-ads.txt for Google Ad Manager](app-ads-txt.md).
    * Google AdMob: see [Using AdMob](app-ads-txt.md#using-admob) on the same page.
* [Consent messages](consent.md), so that your app asks users for consent where Google requires it.
