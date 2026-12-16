# Set up app-ads.txt for Google Ad Manager

An **app-ads.txt** file lists the sellers that are allowed to sell your app's ad inventory. Google uses it to establish who owns your app. According to Google, a missing or incorrect file can stop line items from spending on your app.

Your app uses ad units from your own Google Ad Manager account, so this file is yours to publish. Kodular does not host it for you.

## 1. Add your developer website to your Play listing

1. Sign in to Play Console.
2. Select an app.
3. On the left menu, click **Store presence**, then **Store settings**.
4. Scroll to **Store listing contact details**.
5. Add your developer website URL.

Google Play can take up to 24 hours to detect the new website.

## 2. Generate the file in Ad Manager

1. Sign in to Google Ad Manager.
2. Click **Admin**, then **Ads.txt management**.
3. Open the **app-ads.txt** tab and click **Create an ads.txt file**.
4. Review the generated rows. Each row is a seller account that is allowed to sell your inventory.

The page is only available when your Ad Manager network has at least one linked Ad Exchange account, and when your user has the "Ads.txt management" permission.

## 3. Publish the file on your website

Click **Copy text to clipboard** or **Download ads.txt file**, and place the result at the root of the developer website from step 1, named `app-ads.txt`. For a website at `https://example.com`, the file has to be reachable at `https://example.com/app-ads.txt`.

## 4. Check the status

After 24 hours, return to **Ads.txt management** and check the authorization status of your app. Keep the file up to date when you start working with other sellers: the generator only knows Google seller accounts.

These steps follow Google's article [Create ads.txt/app-ads.txt in Ad Manager](https://support.google.com/admanager/answer/7544382). That article also links to a tool for validating the file's syntax.
