# Project settings

Project settings hold the details about the whole app. The screen properties you set in the Designer apply to one screen. Project settings apply to every screen.

Click the gear icon in the Designer toolbar row, next to the image icon and the robot icon. The **Project settings** dialog opens with five tabs: **General**, **Theming**, **Publishing**, **Monetization**, and **API Keys**.

![Project settings, General tab](../assets/images/guides/project-settings/general.png)

The Project settings dialog, General tab.

## General

* **App Name** is the name users see in the phone launcher, the settings screen, and other parts of Android. It can be different from your project name. You change the project name on the Projects screen. You change the app name here.
* **Icon** is the launcher icon next to the app name. Use a square or round PNG image. The dialog recommends 512x512 pixels.
* **Splash Screen** shows a branding screen while your app loads. Turn it on, then pick a **Splash Image**.
* **Accepted Shared Text Types** lists the shared text types other apps can send into Screen1. Leave it on None unless you want your app to receive shared files.
* **Sizing** picks how layouts are sized. **Responsive** uses the real size of the device screen. **Fixed** builds the layout for one fixed size screen and scales it. See [Responsive sizing](responsive-design.md).
* **Show Lists As Json** changes how lists are shown in blocks. Leave it off unless you know you need JSON list text.
* **RTL Support** switches layouts to right to left when the phone language uses a right to left script.
* **Tutorial URL** loads Kodular tutorials into your project.
* **Default File Scope** picks where file components read and write by default. The File component has its own scope property, so check there if a file lands in the wrong place.

## Theming

![Project settings, Theming tab](../assets/images/guides/project-settings/theming.png)

The Project settings dialog, Theming tab.

* **Primary Color** is the color used most often across your screens and components. It is usually your brand color.
* **Primary Color Dark** is the darker variant used for darker regions such as the status bar.
* **Accent Color** themes secondary elements such as scrollbars, text box cursors, and checkboxes.
* **Theme** picks the overall Light or Dark Material theme.

## Publishing

![Project settings, Publishing tab](../assets/images/guides/project-settings/publishing.png)

The Project settings dialog, Publishing tab.

* **Target SDK Level** is set by Kodular Creator. Do not edit it.
* **Minimum SDK Level** is the lowest Android version that can install your app. Phones below that version cannot install it. Keep it as low as you can to reach more devices.
* **Package Name** uniquely identifies your app in app stores. Choose it once and keep it. Changing it later means stores see a different app.
* **Version Code** is the number stores use to tell your versions apart. Increase it by 1 every time you export for publishing. Play rejects an upload with a Version Code that is not higher than the previous upload. See [Publishing your app](publishing.md).
* **Version Name** is the version text users see, for example 1.2. It can be any text.

## Monetization

The Monetization tab holds the app-wide IDs for ad networks, such as the Google Ads App ID, the Start.io App ID, the Unity Ads Game ID, and the AppLovin SDK Key. See [Monetization project settings](monetization/project-settings.md) for which field each network needs and what happens when a field is empty.

![Project settings, Monetization tab](../assets/images/guides/monetization/project-settings-monetization.png)

The Project settings dialog, Monetization tab.

## API Keys

![Project settings, API Keys tab](../assets/images/guides/project-settings/api-keys.png)

The Project settings dialog, API Keys tab.

* **Google Play Games App ID** connects your app to Google Play Games.
* **OneSignal App ID** connects your app to OneSignal push notifications.
* **Google Maps API Key** connects your app to Google Maps.
* **Google Cloud Project Number** connects the Play Integrity component to your Google Cloud project.
