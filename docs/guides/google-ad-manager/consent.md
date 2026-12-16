# Consent messages for your app

The Google Ad Manager and Google AdMob components use Google's **User Messaging Platform (UMP) SDK**. It shows the consent message you created for your app, and it tells the components whether ads may be shown to a user.

You do not need any blocks for this. Each of these components handles the consent request by itself: it asks for the consent information, shows the message when one is required, and initializes the ads SDK once consent allows ads.

## 1. Create a message in your Google account

In your AdMob or Ad Manager account, open **Privacy & messaging** and create a user message for your app. Google describes the available message types in [Set up UMP SDK](https://developers.google.com/admob/android/privacy).

## 2. Enter the Google Ads App ID

In Kodular Creator, open _Project settings > Monetization_ and enter the **Google Ads App ID** of that same app. The UMP SDK uses this ID to find the message for your app, so it has to match the app you created the message for.

## 3. Build your app

Build the app as usual. Users in regions where Google requires consent see the message before ads are shown.

## Testing the message

Turn on **Test Mode** in the component. The component then treats the device as if it were in the European Economic Area, forgets earlier consent choices and shows the message on every start, wherever the device really is. Test Mode is always on in the Companion.

## If the message does not appear

* If you use AdMob, your AdMob account has to be approved by Google before the UMP SDK shows privacy messages. Accounts that are pending verification or disapproved behave as if consent were not required, even in Test Mode.
* The **Google Ads App ID** in Project settings does not belong to the app you published the message for.
* No message has been published for that app in your Google account.
* The user already answered, or is in a region where Google does not require consent.
