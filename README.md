# Expo nested orientation reproduction

Minimal Expo Router reproduction for [expo/expo#48912](https://github.com/expo/expo/pull/48912).

`ScreenOrientationViewController` currently checks itself and one child-controller level for a React Native Screens orientation owner. The included config plugin inserts two otherwise-transparent UIKit containment wrappers around the React controller, reproducing a hierarchy that is deeper than that fixed lookup.

## Result

| Build | Portrait route | Landscape route | Return |
| --- | --- | --- | --- |
| Stock `expo-screen-orientation@55.0.18` | `420 x 912` | Route changes, but remains `420 x 912` | Portrait |
| PR #48912 lookup | `420 x 912` | Correctly rotates to `912 x 420` | Restores `420 x 912` |

### Before

![Stock behavior: the landscape route remains portrait](recordings/before-transition.gif)

[Full-resolution recording](recordings/before.mp4)

### After

![Patched behavior: the route rotates to landscape and restores portrait](recordings/after.gif)

[Full-resolution recording](recordings/after.mp4)

The inline previews play at 2x speed. Both full-resolution recordings were captured from the same simulator flow with checkpoints: open the portrait route, tap **Open landscape route**, and observe the resulting interface dimensions. The after run additionally returns to portrait.

## Run the reproduction

```sh
npm install
npx expo prebuild --clean
npm run ios
```

Wait two seconds after launch for the fixture wrappers to be installed, then tap **Open landscape route**.

The repository intentionally contains no product code or branding. The wrapper config plugin exists only to create a deterministic UIKit hierarchy for this reproduction.
