# ✅ To-Do List App

A clean and simple To-Do List mobile application built with **React Native CLI**. Manage your tasks effortlessly — add, edit, delete, and mark them as complete.

---

## 📱 Screens

### 🏠 Home Screen
- Displays all tasks in a scrollable list
- Each task has:
  - A **checkbox** to mark it as complete/incomplete
  - An **Edit** button to modify the task
  - A **Delete** button to remove the task
- A **"New Task"** button to navigate to the Add Task screen

### ➕ Add Task / ✏️ Edit Task Screen
- Doubles as both the **Add Task** and **Edit Task** screen
- The screen title and button label update dynamically based on context:
  - **Adding** a new task → titled *"Add Task"*
  - **Editing** an existing task → titled *"Edit Task"* with the task's current content pre-filled
- Navigated to via React Navigation

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native CLI | Core framework |
| React Navigation | Screen navigation |
| JavaScript | App logic and UI |

---

## 🚀 Getting Started

> **Prerequisites:** Make sure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

### Step 1: Install Dependencies

```sh
npm install
# OR
yarn install
```

### Step 2: Start Metro

Start the Metro bundler from the root of the project:

```sh
npm start
# OR
yarn start
```

### Step 3: Run the App

Open a **new terminal** and run the app on your target platform:

#### Android

```sh
npm run android
# OR
yarn android
```

#### iOS

Install CocoaPods dependencies (required on first clone or after updating native deps):

```sh
bundle install          # Only needed once, to install CocoaPods itself
bundle exec pod install # Run this every time native dependencies change
```

Then launch the app:

```sh
npm run ios
# OR
yarn ios
```

> If set up correctly, the app will launch on your Android Emulator, iOS Simulator, or connected physical device. You can also run it directly from **Android Studio** or **Xcode**.

---

## 🗂️ Project Structure

```
TodoApp/
├── android/              # Android native project
├── ios/                  # iOS native project
├── src/
│   ├── screens/
│   │   ├── HomeScreen.jsx        # Task list with checkbox, edit & delete
│   │   └── AddEditTaskScreen.jsx # Add new / edit existing task
│   └── navigation/
│       └── AppNavigator.js       # React Navigation stack setup
├── App.js                # App entry point
└── package.json
```

> The folder structure above is a suggested convention. Adjust paths to match your actual project layout.

---

## 🔄 Navigation

This app uses **React Navigation** (Stack Navigator) to move between screens:

- `HomeScreen` → `AddEditTaskScreen` (when adding or editing a task)
- `AddEditTaskScreen` → `HomeScreen` (on save or cancel)

Navigation params are used to pass the existing task data when editing, allowing the `AddEditTaskScreen` to distinguish between add and edit modes.

---

## ✏️ Modifying the App

Open any screen file in your editor and save — changes will reflect instantly via **Fast Refresh**.

To force a full reload and reset app state:

- **Android:** Press <kbd>R</kbd> twice, or open the Dev Menu with <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS) and select **"Reload"**
- **iOS:** Press <kbd>R</kbd> in the iOS Simulator

---

## 🐛 Troubleshooting

If you run into issues, check the official [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

Common fixes:
- **Metro cache issues:** Run `npm start -- --reset-cache`
- **Android build issues:** Run `cd android && ./gradlew clean`
- **iOS build issues:** Delete `Pods/` and re-run `bundle exec pod install`

---

## 📚 Learn More

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation Docs](https://reactnavigation.org/docs/getting-started)
- [React Native CLI](https://github.com/react-native-community/cli)
- [React Native Blog](https://reactnative.dev/blog)
- [`@facebook/react-native` on GitHub](https://github.com/facebook/react-native)
