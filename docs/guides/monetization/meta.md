# Facebook (Meta)

Meta has no Project settings field. Each component takes its own Placement ID, set in the Designer properties.

1. In your Meta monetization account, create a placement of the type you need and copy its ID.
2. Add the Meta component to your screen and paste the placement ID into its Placement ID property.

## Formats

* Banner
* Interstitial
* Rewarded Video
* Rewarded Interstitial
* Native
* Native Banner

NativeBanner renders itself at fixed heights (50, 100 or 120). For the hand-built layout, use Native. See [Native ads](native-ads.md).

## Test Mode

Meta components have a Test Mode property in the Designer. It applies process wide and stays on until the app restarts. Turn it off before you release.

You can also call **AddTestDevice** with the hashed ID of your test device, so only your device gets test placements.

## Loading and showing

Call **Load Ad**, wait for the loaded event, then show. If the Placement ID is empty or wrong, nothing fills and the loaded event never fires.
