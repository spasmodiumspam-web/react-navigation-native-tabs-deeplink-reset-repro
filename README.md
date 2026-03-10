# BuggedNav

Bare React Native (TypeScript) app based on the latest template (`react-native@0.84.1`) with:

- Root stack navigator
- Experimental tab navigator inside the stack (`@react-navigation/bottom-tabs/unstable`)
- 3 tabs (`Tab 1`, `Tab 2`, `Tab 3`)
- `Details` screen in the same root stack
- Tab 3 button uses normal navigation to `Details`
- Deeplink that rebuilds history to `Tab 3 -> Details`

## Navigation behavior

The deeplink target is:

```txt
buggednav://tab3/details
```

When opened, the app resets navigation state to:

1. Tabs navigator with `Tab 3` selected
2. `Details` pushed on top

So pressing back from `Details` lands on `Tab 3`.

## Install

```sh
npm install
```

### iOS only

```sh
bundle install
bundle exec pod install --project-directory=ios
```

## Run

```sh
npm start
```

In a second terminal:

```sh
npm run android
# or
npm run ios
```

## Trigger the deeplink

### Android (ADB)

```sh
adb shell am start -W -a android.intent.action.VIEW -d "buggednav://tab3/details" com.buggednav
```

### iOS simulator

```sh
xcrun simctl openurl booted "buggednav://tab3/details"
```
