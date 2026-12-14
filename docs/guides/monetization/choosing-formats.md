# Choosing an ad format

Pick the format by when the user should see it, not by which pays most. A format that interrupts at the wrong moment costs you users.

* **Banner** sits in your layout and earns while the user reads. Place it where it does not cover content the user came for.
* **Interstitial** is a full screen ad between actions. Show it after a completed action, for example when a level ends or a download finishes. Never on screen open.
* **Rewarded** trades a reward for watching. Grant the reward in the Rewarded event only, after the ad actually finished. Granting it on show, or on close, pays people who skipped.
* **App Open** shows when the app opens or comes back to the foreground. Keep one App Open component per app.
* **Native** blends into your lists if you design it to. It takes the most setup. See [Native ads](native-ads.md).

MREC is a larger banner. Cover Ad is a Start.io full screen format shown on its own terms. Offerwalls send the user out of the app to complete third party offers.

## The load pattern

Every network follows the same rhythm:

1. Call **Load Ad** when the screen shows or soon after.
2. Wait for the loaded event (**Ad Loaded**).
3. Check readiness where the component offers it (Is Loaded), then call **Show Ad**.

Never show on a fixed timer. If no fill came back, the timer fires into nothing and the user sees a dead tap.
