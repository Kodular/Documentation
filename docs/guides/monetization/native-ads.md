# Native ads

A native ad does not come with its own layout. You build the ad's look yourself out of ordinary Labels, a Button and an Image, place them inside the native ad layout component, and then tell the component which of your pieces carries the headline, the body text, the icon and the call to action.

That wiring is the whole job. Get it wrong and the ad either refuses to load or throws a runtime error.

## How it works

1. Add the native ad component to your screen.
2. Drag your own components inside it: typically a Label for the headline, a Label for the body, an Image for the icon, and a Button for the call to action.
3. Select the native component and assign your pieces to its properties in the Designer: **Headline Label**, **Body Label**, **Call To Action Button**, **Icon Image**.
4. Make sure the ad unit ID is set the way your network needs it (see the per-network pages), then call **Load Ad** in blocks.
5. The ad fills in the **Ad Loaded** event. If the ad carries an asset whose view you did not wire, a runtime error is raised.

```
AdMobNativeAdLayout (the ad component)
  Headline Label        -> AdsHeadline      (your Label)
  Body Label            -> AdsBody          (your Label)
  Call To Action Button -> AdsButton        (your Button)
  Icon Image            -> AdsIcon          (your Image)
```

## What each network requires

| Network | Required wiring | Optional |
|---|---|---|
| Google AdMob | Headline Label, Call To Action Button, Icon Image | Body Label, Star Rating Label, Price Label, Store Label, Advertiser Label. Show Media Content (default off) builds a media view inside the component at load time. |
| Google Ad Manager | Headline Label, Call To Action Button, Icon Image | Same optional labels as AdMob. |
| Start.io | Headline Label, Body Label, Call To Action Button, Icon Image | Rating Label, Category Label, plus the Primary Image Size setting (default 150 by 150). Getter blocks (Rating, Installs, Category, Package Name, CallToAction) expose the loaded ad without wiring. |
| AppLovin MAX | Headline Label | Body Label, Call To Action Button, Icon Image, Advertiser Label, Star Rating Label. Optional Media Container and Options Container (Vertical Arrangements placed inside the component): if you set them, the media view and AdChoices view go there and must stay visible, network policy requires it; if you leave them unset, the SDK adds its own views. The ad unit must be type Manual in the MAX dashboard. |
| Pangle | Title Label, Description Label, Call To Action Button, Icon Image | Demo slot in Test Mode (see [Offerwalls](offerwalls.md)). |
| Yandex | Title, Body, Call to action and Icon labels | Domain label, sponsored "Ad" marker, warning and feedback icon, price, age, review count labels. |
| Facebook (Meta) Native | Headline, Body, Call to action and Icon | AdChoices position. NativeBanner renders itself at fixed heights (50, 100 or 120) and needs far less wiring. |

## Loading

Call **Load Ad** and wait for **Ad Loaded**. Load Ad does nothing while a load is already running, while ads are disabled (**Ad Enabled** off), or when the required Ad Unit ID is missing. A missing AdMob ad unit fires **Ad Failed To Load** with error code -1.

Two traps:

* **Start.io** fires an **Ad Not Displayed** event when the layout is not visible on screen. A native layout hidden behind another arrangement will never display.
* The **NativeAdAssetKey** helper dictionary lookup currently returns nothing for every key. Do not build your layout around reading assets out of that dictionary. Wire the Labels, Button and Image instead. Where getter blocks exist (Start.io Rating, Installs and friends), use those.
