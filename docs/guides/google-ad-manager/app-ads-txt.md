# Set up app-ads.txt for Google Ad Manager

An **app-ads.txt** file lists the sellers that are allowed to sell your app's ad inventory. Google uses it to establish who owns your app. According to Google, a missing or incorrect file can stop line items from spending on your app.

Your app uses ad units from your own Google account, so this file is yours to publish. Kodular does not host it for you.

!!! info "Using Google AdMob only?"
    AdMob has its own way to create and check this file. Follow the steps under [Using AdMob](#using-admob) at the end of this page instead of the Ad Manager steps.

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

## Using AdMob

AdMob gives you a personal snippet for the app-ads.txt file, and it checks the file for you.

Start with step 1 above: AdMob finds your app-ads.txt file through the developer website in your Play listing. Google Play can take up to 24 hours to pass a new website on to AdMob.

### 1. Copy your snippet from AdMob

1. Sign in to your AdMob account.
2. Click **Apps** in the sidebar, then click **app-ads.txt**.
3. Click **How to set up app-ads.txt**, then copy the code snippet.

The snippet contains your publisher ID. AdMob cannot verify the file without it.

### 2. Publish the file on your website

Paste the snippet into a text file named `app-ads.txt` and upload it to the root of your developer website, as in step 3 above. Open the address of the file in your browser, for example `https://example.com/app-ads.txt`, to check that it is there.

### 3. Wait for AdMob to verify the file

It can take up to 24 hours for AdMob to crawl and verify the file. To ask AdMob to check sooner, open **Apps > app-ads.txt** in AdMob, expand the row of your app and click **Check for updates**. The button is not always available.

### 4. Check the status

Under **Apps > app-ads.txt** in AdMob you can see the status of the file for each of your apps.

These steps follow Google's article [Set up an app-ads.txt file for your app](https://support.google.com/admob/answer/9363762).
