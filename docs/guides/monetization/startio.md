# Start.io

Start.io needs one identifier per app. Put your Start.io App ID into Project settings, Monetization tab. See [Ad network settings in Project settings](project-settings.md).

Start.io components have no per-component ad unit IDs. The App ID is the whole setup.

!!! warning
    If the Start.io App ID field is empty, ads fall back to a Kodular demo App ID. Ads will show while testing, but they earn for the wrong app.

## Formats

* Banner
* Interstitial
* Rewarded
* MREC
* Cover Ad
* Native Ad Layout (see [Native ads](native-ads.md))
* Offerwall

## Test Mode

Each Start.io component has a Test Mode property in the Designer. Turning it on for one component turns test traffic on for all Start.io components in the app. Turn it off again before you release.

## Loading and showing

Call **Load Ad** when you want an ad ready, then show it when the loaded event fires. Cover Ad and App Open style formats present themselves on their own terms; read the component page for each format before wiring it up.
