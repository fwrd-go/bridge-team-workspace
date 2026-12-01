# Bridge Team Workspace mobile apps

The Android and iOS projects package the repository's workspace dashboard and connect to its Firebase project. The native bundle identifier is `org.bridgekids.workspace` on both platforms. Confirm that the publisher can register this identifier before creating the store records.

## Prepare the web bundle

From this directory, with Node.js 22 or later, run:

```sh
npm ci
npm run sync
```

Run the sync again after changing the workspace HTML or Firebase integration. The mobile builds use the bundled Firebase SDK. Invite testers using an existing Firebase email/password account whose email is listed in the workspace membership documents. If an existing member uses Google sign-in, link an email/password credential to their existing Firebase account before they test the app. Mobile sign-in uses email/password. The website continues to offer Google sign-in.

The app starts with its own local storage. Firebase-backed workspace records can sync after sign-in according to membership and the deployed Firestore rules. Browser-only drafts and device-local attachments do not transfer to the app. The Gmail and Drive links still use the service's own account permissions.

## Android private beta

Use JDK 21 and install Android SDK Platform 36 and Build-Tools 35.0.0. Set `ANDROID_HOME` to the SDK directory. From this directory:

```sh
npm run build
npx --no-install cap sync android
cd android
./gradlew assembleDebug
```

The signed debug APK is at `android/app/build/outputs/apk/debug/app-debug.apk` relative to this README. Share it directly with testers through a private channel. On the device, open the APK and follow Android's prompts to allow installation from the application used to open it. Subsequent APKs must use the same signing key to update an existing install. For an ongoing beta, use an owner-controlled release key and a Google Play testing track.

For Google Play, create a Play Console app record, configure release signing, and build a signed Android App Bundle. The debug APK is for direct testing. Keep release signing material outside version control.

## iPhone private beta

On a Mac with a supported Xcode version, run `npm run sync` and open `ios/App/App.xcodeproj`. In the **App** target, select the Apple Developer team under **Signing & Capabilities**. Register the bundle identifier, create the corresponding App Store Connect app record, and use **Product → Archive** followed by **Distribute App** to upload it. Enable the build for a private TestFlight group and invite testers by email. Apple may require beta review for external testers.

## Before sharing either build

Sign in with an invited test account on each platform. Confirm that only its assigned workspaces are available, make a test update and check it on the website, and check that external links open. GitHub Actions compiles Android and the iOS Simulator project without publishing install files.
