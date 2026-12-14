# Unity Ads

Unity needs two identifiers: a Game ID for the app, and a placement ID per ad.

1. Put your Unity Ads Game ID into Project settings, Monetization tab. See [Ad network settings in Project settings](project-settings.md).
2. Add the Unity component to your screen and paste the placement ID into its Ad Unit ID property.

If the Game ID field is empty, the component falls back to a Kodular demo Game ID. Ads will show, but they earn for the wrong app. Fill the field with your own Game ID before you release.

## Formats

* Banner
* Interstitial
* Rewarded

## Test Mode

There is no Test Mode toggle you can reach in the Designer for Unity components. Test ads show in the Companion. In exported builds, test on a device you registered in the Unity dashboard.

## Loading and showing

Call **Load Ad**, wait for the **Ad Loaded** event, then call **Show Ad**. For rewarded ads, grant the reward in the Rewarded event only. See [Choosing an ad format](choosing-formats.md).
