# AppLovin MAX

AppLovin MAX (often written AppLovin Max) needs a shared SDK key plus one ad unit ID per component.

1. In the AppLovin dashboard, open **Account, Keys** and copy your SDK key.
2. Paste the SDK key into Project settings, Monetization tab (AppLovin SDK Key field). See [Ad network settings in Project settings](project-settings.md).
3. Add the AppLovin component to your screen and paste the MAX ad unit ID into its Ad Unit ID property.

If the SDK Key field is empty, ads never load.

## Formats

* Banner
* Interstitial
* Rewarded
* App Open
* MREC
* Native (see [Native ads](native-ads.md))

For Native ads the ad unit must be a **Manual** type unit in the AppLovin dashboard. Automatic units will not fill a native layout.

## Extras on the components

* **ShowPlacement**: names the placement shown with the ad. The Banner and MREC components also have a **Placement** property that names the placement that requested it. Useful later when you compare earnings per placement in your dashboard.
* **Muted**: start video ads muted.
* **VerboseLogging**: extra log output while you debug a fill problem. Leave it off in release builds.
* **Show Mediation Debugger**: a method on the interstitial component that opens AppLovin's mediation debugger on the device. Use it when ads will not fill in a real build.

## Test Mode

There is no Test Mode toggle for AppLovin MAX components. Register your test device in the AppLovin dashboard instead, so your own testing never generates billable impressions. Test Mode is process wide: it must be requested before the first ad loads, so set your test device up before you run a real build.

## Loading and showing

Call **Load Ad**, wait for the loaded event, then show. Test Mode is set process wide by the SDK, so set your test device up before you test a real build.
