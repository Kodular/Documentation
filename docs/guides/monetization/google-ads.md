# Google AdMob and Ad Manager

Google AdMob and Google Ad Manager share one field: the Google Ads App ID in Project settings, Monetization tab. See [Ad network settings in Project settings](project-settings.md).

## Setup

1. In your AdMob or Ad Manager account, create an ad unit of the type you need and copy its ID. You need one ad unit per placement in your app.
2. Open Project settings, Monetization tab, and paste your Google Ads App ID into the Google Ads App ID field.
3. Add the ad component to your screen and paste the ad unit ID into its Ad Unit ID property in the Designer.

## Formats

Both networks offer the same set of components:

* Banner
* Interstitial
* Rewarded
* Rewarded Interstitial
* App Open
* Native Ad Layout (see [Native ads](native-ads.md))

## Loading and showing

1. Call the component's **Load Ad** block when your screen shows.
2. When the **Ad Loaded** event fires, the ad is ready. Some components also expose an Is Loaded check you can test before showing.
3. Call **Show Ad** from that point on. Do not show on a fixed timer. If no fill came back, showing does nothing and the user sees nothing happen.

!!! note
    There is no Test Mode toggle for AdMob or Ad Manager components in the Designer. In the Companion, test ads are served for you automatically, and demo ad unit IDs are substituted.

!!! warning
    Demo ad unit IDs belong in the Companion only. If a demo ID ends up in a release build, the ad earns nothing and serving fake impressions risks your ad account.
