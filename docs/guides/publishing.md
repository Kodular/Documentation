# Publishing your app

You build your app from the **Export** menu in the top bar.

![The Export menu](../assets/images/guides/publishing/export-menu.png)

The Export menu. Pick Android App (.apk) or Android App Bundle (.aab).

* **Android App (.apk)** installs on a phone. Use it to test on your own device or to send the app file to someone else.
* **Android App Bundle (.aab)** is the file Google Play accepts for publishing. Use it for the store.

## Before you export for Play

1. Open Project settings, Publishing tab. Increase **Version Code** by 1. Play rejects any upload that is not higher than the previous upload.
2. Make sure your keystore is imported. See [Your keystore](keystore.md). The app is signed with that keystore.
3. Leave the **Package Name** as it is. Stores use it to identify your app. Changing it later means publishing a new app listing.

## Export an APK to test

1. Click **Export**, then **Android App (.apk)**.
2. Wait for the build to finish.
3. Download the file and install it on your phone, or send it to the phone you want to test on.

## Upload an AAB to Google Play

You need a Google Play Console account first. Then:

1. Click **Export**, then **Android App Bundle (.aab)**.
2. Wait for the build to finish and download the .aab file.
3. In Play Console, create your app. Use the same **Package Name** you set in Project settings.
4. Upload the .aab file in the release you are preparing.
5. Fill in the store listing: descriptions, screenshots, and the app icon.
6. Roll the release out.

!!! warning
    Two things lock you in once an app is on Play. You cannot change the **Package Name**. You cannot change the signing keystore. Publishing as a new app is the only way around either one, and users of the old listing do not move over automatically.
