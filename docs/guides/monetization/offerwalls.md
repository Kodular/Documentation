# Offerwalls: Tapjoy, Torox, Yandex and Pangle

An offerwall shows the user a list of third party offers. Tapping an offer sends the user out of your app, and completing an offer earns you a reward. Four networks here offer one, and they each store their keys in a different place.

## Tapjoy Offerwall

Tapjoy has no Project settings field. Its SdkKey and PlacementName properties live on the component itself (both are hidden in the Designer property list, set them from blocks if needed).

Tapjoy has no test ads. With Test Mode on, the offerwall blocks on purpose. Register your device as a test device in the Tapjoy dashboard instead.

## Torox Offerwall

Torox stores both identifiers in Project settings, Monetization tab: the Torox App ID and the Torox Secret Key. See [Ad network settings in Project settings](project-settings.md).

Torox has no demo credentials and no fallback. If either field is empty, the offerwall cannot start.

## Yandex

Yandex has no Project settings field either. Each component takes a Block ID, in the format `R-M-XXXXXX-Y`, copied from your Yandex advertising account.

Yandex formats: Banner, Interstitial, Rewarded and Native Ad Layout. The designer Test Mode property swaps in demo blocks, so you can test the layout without a real Block ID.

## Pangle

Pangle App ID goes into Project settings, Monetization tab, and each component takes its own Ad Unit ID (the placement or code ID). See [Ad network settings in Project settings](project-settings.md).

Pangle formats: Banner, Interstitial, Rewarded, App Open and Native.

!!! note
    Pangle Test Mode only works when the App ID in Project settings is the Pangle test App ID `8025677`. With a real App ID, test placements do not resolve. An unregistered App ID fails with SDK error 40060.
