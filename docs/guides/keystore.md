# Your keystore

Your keystore is the file that proves an app update really came from you. Android signs every build of your app with it. Stores check that signature before they accept an update. If the signature changes, the store treats the build as a different app.

!!! warning
    If you lose your keystore, you can never update that app on Google Play again. There is no reset. Download a copy with **Export keystore** and keep it somewhere safe.

## Where to find it

The keystore is not in Project settings. It belongs to your account, not to one project.

Click the account icon at the top right. Click **Preferences**. Open the **General** tab. The **Keystore** section is there.

![Preferences, General tab, with the Keystore section](../assets/images/guides/keystore/preferences-keystore.png)

Preferences, General tab. The Keystore section sits below the Editor toggles.

## Import, export, and delete

* **Import keystore** uploads a `.keystore` file to your account. Builds for all your projects use it.
* **Export keystore** downloads a copy of the current keystore. Do this once after you import a keystore you care about.
* **Delete keystore** removes it from your account. Only do this if you are sure no published app depends on it.

Use one keystore per Play app. If two different apps use the same keystore that is fine. If one Play app ever gets built with a different keystore, Play will refuse the update.

## SHA-1

After you import a keystore, the dialog shows its SHA-1 hash. Before you import one, the slot reads "There is no current keystore to hash".

Paste that SHA-1 into the services that ask for it:

* Firebase, when you register your app signing certificate.
* Google sign-in and Play Games setup.

The SHA-1 belongs to the keystore, not to the project. Import the keystore first, then copy the hash.
