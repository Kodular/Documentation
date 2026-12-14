# Ad network settings in Project settings

Every ad network needs one identifier for your whole app. That identifier goes in Project settings, not on the component. Click the gear icon in the Designer toolbar, open Project settings, and pick the Monetization tab on the left.

![](../../assets/images/guides/monetization/project-settings-monetization.png)

Project settings, Monetization tab

| Field | Serves | If you leave it empty |
|---|---|---|
| Google Ads App ID | Google AdMob and Google Ad Manager | The Google ads SDK cannot start in exported builds. In the Companion a demo App ID is used. |
| Start.io App ID | All Start.io components | Falls back to a Kodular demo App ID. Ads still show, but they earn for the wrong app. |
| Unity Ads Game ID | All Unity components | Falls back to a Kodular demo Game ID. Ads still show, but they earn for the wrong app. |
| AppLovin SDK Key | All AppLovin MAX components | Ads never load. |
| Pangle App ID | All Pangle components | Init fails. |
| Torox App ID | Torox Offerwall only | The offerwall cannot start. There is no demo fallback. |
| Torox Secret Key | Torox Offerwall only | The offerwall cannot start. |

!!! tip "Where does each ID go?"
    App IDs go in Project settings. Ad Unit IDs, Placement IDs and Block IDs go on the component itself, in the Designer properties on the right side of the screen.

## Networks with no settings field

Some networks have no Project settings field. Everything they need sits on the component:

* **Facebook (Meta)**: a Placement ID on each component.
* **Tapjoy**: the SDK key and placement name on the component.
* **Yandex**: a Block ID on each component.
* **Pollfish**: the API key on the component.
* **In App Billing**: product IDs you pass to the Purchase block at runtime.

## Old stub components

The Amazon, AdColony and LeadBolt components are old stubs. They load in old projects so those projects still open, but they no longer serve ads. Do not build new setups on them.

## Next step

Fill the field for your network, then finish the setup for that network:

* [Google AdMob and Ad Manager](google-ads.md)
* [Start.io](startio.md)
* [Unity Ads](unity.md)
* [AppLovin MAX](applovin-max.md)
* [Offerwalls](offerwalls.md)
