# DoorDash App - Expo React Native Project

> **Project Description Placeholder**:  
> *Add your project description here. For example: A modern, production-grade mobile application built with React Native and Expo, replicating the core user experience of DoorDash including restaurant discovery, menu navigation, cart management, and order tracking.*

---

## 📖 Table of Contents
1. [Prerequisites](#-prerequisites)
2. [Windows Setup](#-windows-setup)
3. [Android Studio Setup](#-android-studio-setup)
4. [Environment Variables Setup](#-environment-variables-setup)
5. [Create & Configure Android Emulator](#-create--configure-android-emulator)
6. [Clone the Project](#-clone-the-project)
7. [Installation & Running the Project](#-installation--running-the-project)
8. [Useful Commands](#-useful-commands)
9. [Troubleshooting & FAQs](#-troubleshooting--faqs-windows-specific)

---

## 🛠 Prerequisites

Before setting up the project, you must install several essential software tools on your Windows computer. Below is the complete list of required tools, their purpose, and their official download links:

| Tool | Purpose / Why It's Needed | Download Link |
| :--- | :--- | :--- |
| **Node.js (LTS)** | JavaScript runtime required to execute Expo and manage project dependencies via `npm`. | [Download Node.js LTS](https://nodejs.org/) |
| **Git for Windows** | Version control tool to clone the project repository and manage source code. | [Download Git](https://git-scm.com/download/win) |
| **Visual Studio Code** | Modern code editor for writing and editing TypeScript / React Native code. | [Download VS Code](https://code.visualstudio.com/) |
| **Android Studio** | Provides the Android SDK, Android Device Manager, and Virtual Emulator to run your app on Windows. | [Download Android Studio](https://developer.android.com/studio) |
| **OpenJDK 17 (Java)** | Required by React Native and Android build tools to build Android binaries. *(Included automatically with Android Studio)*. | [Download Adoptium Temurin OpenJDK 17](https://adoptium.net/) |
| **Expo CLI** | Tooling to bundle and run Expo apps. Integrated automatically via `npx expo`. | Installed automatically via `npm` |
| **Expo Go (Optional)** | Mobile application for physical Android devices to test the app without an emulator. | [Google Play Store Link](https://play.google.com/store/apps/details?id=host.exp.exponent) |
| **Environment Variables** | Configuration in Windows to allow command line tools (`adb`, `emulator`) to be recognized globally. | Configured manually in Windows Settings |

---

## 🖥 Windows Setup

Follow these step-by-step instructions to install all required foundational tools on your Windows system.

### 1. Install Node.js LTS
1. Go to the [Node.js Official Website](https://nodejs.org/) and download the **LTS (Long Term Support)** installer for Windows (`.msi`).
2. Run the downloaded installer.
3. Follow the setup wizard:
   - Accept the license agreement.
   - Keep the default installation directory (`C:\Program Files\nodejs\`).
   - Ensure the **"Add to PATH"** feature is selected.
   - (Optional) Check the box to install necessary tools for native modules if prompted.
4. Click **Install** and then **Finish**.

#### Verify Node.js & npm Installation
Open **Command Prompt** or **PowerShell** and run:
```cmd
node -v
npm -v
```
*Expected Output:*
- `node -v` outputs `v20.x.x` or `v22.x.x` (or your installed LTS version).
- `npm -v` outputs `10.x.x` or higher.

---

### 2. Install Git for Windows
1. Download the Windows installer from [Git for Windows](https://git-scm.com/download/win).
2. Launch the installer executable (`.exe`).
3. During setup:
   - Accept default settings for component selection.
   - Select **"Git from the command line and also from 3rd-party software"**.
   - Choose your preferred default text editor (e.g. Visual Studio Code).
   - Keep default line ending conversion (**"Checkout Windows-style, commit Unix-style"**).
4. Click **Install** and **Finish**.

#### Verify Git Installation
In your Command Prompt or PowerShell, run:
```cmd
git --version
```
*Expected Output:* `git version 2.x.x.windows.x`

---

### 3. Install Visual Studio Code
1. Download the Windows installer from the [VS Code Website](https://code.visualstudio.com/).
2. Run the installer.
3. During installation, check the following options:
   - ✅ *Add "Open with Code" action to Windows Explorer file context menu*
   - ✅ *Add "Open with Code" action to Windows Explorer directory context menu*
   - ✅ *Add to PATH (requires shell restart)*
4. Complete installation and open VS Code.
5. Recommended Extensions to install in VS Code:
   - **ESLint**
   - **Prettier - Code formatter**
   - **React Native Tools**
   - **Expo Tools**

---

### 4. Install Android Studio
1. Download the latest installer from the [Android Studio Official Website](https://developer.android.com/studio).
2. Run the setup executable (`android-studio-xxxx.x.x-windows.exe`).
3. In the Configuration screen, ensure both options are checked:
   - ✅ **Android Studio**
   - ✅ **Android Virtual Device**
4. Keep the default installation location (`C:\Program Files\Android\Android Studio`).
5. Click **Next**, **Install**, and **Finish**.

---

## 🤖 Android Studio Setup

Detailed configuration of Android Studio is required so Expo can build and launch your Android application.

### 1. First Launch Setup Wizard
1. Launch **Android Studio**.
2. If asked to import settings, select **"Do not import settings"** and click **OK**.
3. On the Setup Wizard welcome screen, click **Next**.
4. Choose **Standard** installation type.
5. Select your preferred theme (Dark or Light).
6. On the **SDK Components Setup** screen, ensure the following are checked:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device
7. Click **Next**, accept the license agreements for all packages, and click **Finish** to allow Android Studio to download required components.

---

### 2. Open SDK Manager
1. On the Android Studio Welcome Window, click **More Actions** (three dots) -> **SDK Manager**.  
   *(If you already have a project open, navigate to `Tools` -> `SDK Manager` from the top menu bar)*.

---

### 3. Install Android SDK Platforms
1. In the SDK Manager window, select the **SDK Platforms** tab.
2. Check the box for **Android 14.0 ("UpsideDownCake") - API Level 34** (or **Android 13.0 ("Tiramisu") - API Level 33**).
3. Expand the selected version and check:
   - ✅ **Android SDK Platform 34**
   - ✅ **Google APIs ARM 64 v8a System Image** or **Google APIs Intel x86 Atom_64 System Image**

---

### 4. Install Android SDK Tools & Components
1. Switch to the **SDK Tools** tab.
2. In the bottom right corner, check the box for **Show Package Details**.
3. Ensure the following items are checked:
   - ✅ **Android SDK Build-Tools 34.0.0** (or latest 34.x.x version)
   - ✅ **Android SDK Command-line Tools (latest)**
   - ✅ **Android Emulator**
   - ✅ **Android SDK Platform-Tools**
   - ✅ **Intel x86 Emulator Accelerator (HAXM installer)** or **Android Emulator Hypervisor Driver for AMD Processors** (depending on your CPU)
4. Click **Apply**.
5. Read and **Accept** all license agreements when prompted.
6. Click **Next** to download and install all components, then click **Finish**.

---

## 🌐 Environment Variables Setup

Windows needs environment variables configured so the terminal can locate `adb.exe`, `emulator.exe`, and Android SDK tools.

### Step 1: Find your Android SDK Path
By default on Windows, Android SDK installs to:
```text
C:\Users\<Your-Windows-Username>\AppData\Local\Android\Sdk
```
> 💡 *Note: `AppData` is a hidden folder by default in Windows Explorer. Replace `<Your-Windows-Username>` with your actual Windows user account name (e.g. `C:\Users\Administrator\AppData\Local\Android\Sdk`).*

---

### Step 2: Open Windows Environment Variables Settings
1. Press `Windows Key + R` to open the **Run** dialog box.
2. Type `sysdm.cpl` and press **Enter** (or search "Edit environment variables for your account" in the Start Menu).
3. Select the **Advanced** tab.
4. Click the **Environment Variables...** button at the bottom right.

---

### Step 3: Add System / User Variables

#### 1. Create `ANDROID_HOME`
- Under **User variables for <Your-Username>**, click **New...**.
- **Variable name**: `ANDROID_HOME`
- **Variable value**: `C:\Users\<Your-Username>\AppData\Local\Android\Sdk`
- Click **OK**.

#### 2. Create `ANDROID_SDK_ROOT`
- Under **User variables for <Your-Username>**, click **New...**.
- **Variable name**: `ANDROID_SDK_ROOT`
- **Variable value**: `C:\Users\<Your-Username>\AppData\Local\Android\Sdk`
- Click **OK**.

#### 3. Update the `Path` Variable
- Under **User variables**, select the `Path` variable and click **Edit...**.
- In the Edit window, click **New** on the right side and add each of the following paths individually:
  ```text
  %ANDROID_HOME%\platform-tools
  ```
  ```text
  %ANDROID_HOME%\emulator
  ```
  ```text
  %ANDROID_HOME%\tools
  ```
  ```text
  %ANDROID_HOME%\tools\bin
  ```
- Click **OK** on all windows to save your changes.

---

### Step 4: Verify Environment Variables
> ⚠️ **Important**: Close all existing Command Prompt / PowerShell windows and open a **new terminal window** for environment variable changes to take effect.

Run:
```cmd
adb --version
```
*Expected Output:*
```text
Android Debug Bridge version 1.0.41
Version 34.0.x-xxxxxxx
Installed as C:\Users\<Your-Username>\AppData\Local\Android\Sdk\platform-tools\adb.exe
```

Run:
```cmd
emulator -list-avds
```
*(If no emulators are created yet, this command completes with no errors).*

---

## 📱 Create & Configure Android Emulator

An Android Virtual Device (AVD) allows you to test your mobile app on a simulated Android smartphone directly on your PC.

### Step 1: Open Device Manager
1. Launch **Android Studio**.
2. On the welcome screen, click **More Actions** (three dots) -> **Virtual Device Manager** (or **Device Manager**).

---

### Step 2: Create Virtual Device
1. Click the **Create Virtual Device** button (or **+** icon).
2. Under **Category**, select **Phone**.
3. Select a hardware profile such as **Pixel 7** or **Pixel 6** (devices displaying the Google Play icon are recommended).
4. Click **Next**.

---

### Step 3: Select & Download System Image
1. Under the **Release Name** column, select **UpsideDownCake** (API Level 34) or **Tiramisu** (API Level 33).
2. If a **Download** link appears next to the release name, click it and wait for downloading to complete.
3. Select the downloaded system image and click **Next**.

---

### Step 4: Configure Recommended Hardware Settings
1. **AVD Name**: Enter a name (e.g. `Pixel_7_API_34`).
2. Click **Show Advanced Settings**:
   - **RAM**: Set to `2048 MB` or `4096 MB` (4GB RAM is recommended for optimal emulator performance).
   - **VM Heap**: Set to `512 MB`.
   - **Internal Storage**: Set to `8000 MB` (8GB).
   - **Graphics**: Choose **Automatic** or **Hardware - GLES 2.0**.
3. Click **Finish**.

---

### Step 5: Launch the Emulator
1. In the **Device Manager** table, locate your newly created virtual device.
2. Click the **Play (▶)** button under **Actions**.
3. Wait 1 to 2 minutes for the Android Virtual Device to boot up and display the Android home screen.

---

## 🚀 Clone the Project

Open **Command Prompt**, **PowerShell**, or **Git Bash**, then navigate to your desired directory and run:

```bash
git clone <repository-url>
cd doordash-app
```

> Replace `<repository-url>` with your project's repository URL (e.g. `https://github.com/your-username/doordash-app.git`).

---

## 💻 Installation & Running the Project

### Step 1: Install Project Dependencies
Inside the project root directory (`doordash-app`), run:

```bash
npm install
```
This downloads all required npm packages and React Native dependencies specified in `package.json`.

---

### Step 2: Launch the Android Emulator
Make sure your created Android Virtual Device is running (started via Android Studio Device Manager).

---

### Step 3: Start the Expo Development Server
Run the following command in your project terminal:

```bash
npx expo start
```
or
```bash
npm run android
```

---

### Step 4: Run the App on the Emulator
When the Expo Metro Bundler interactive menu appears in your terminal:
- Press key **`a`** on your keyboard.
- Expo will automatically install the **Expo Go** application onto your running Android Emulator and open your app!

---

### Step 5: Run on a Physical Android Phone (Optional)
If you prefer testing on a real physical Android phone:
1. Download **Expo Go** from the [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent).
2. Connect your Android phone to the **same Wi-Fi network** as your computer.
3. Start the project by running `npx expo start`.
4. Open the **Expo Go** app on your phone and scan the **QR Code** displayed in your computer terminal.

---

## ⌨️ Useful Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Installs all project dependencies. |
| `npx expo start` | Starts the Metro Bundler development server. |
| `npm run android` | Starts Expo and automatically opens the app on your Android Emulator. |
| `npx tsc --noEmit` | Runs the TypeScript compiler to verify type correctness without outputting files. |
| `npx expo lint` | Runs ESLint to check for syntax and style issues. |
| `r` *(in Expo terminal)* | Reloads the app state on the emulator. |
| `m` *(in Expo terminal)* | Toggles the developer menu on the emulator. |

---

## ❓ Troubleshooting & FAQs (Windows Specific)

### 1. `'adb' is not recognized as an internal or external command`
- **Cause**: The Android Platform-Tools path is not added to your Windows environment variables or your terminal session was not restarted.
- **Fix**: Verify `%ANDROID_HOME%\platform-tools` is in your User `Path`. Close all terminal windows and open a new one.

---

### 2. `PowerShell Script Execution Policy Error (ps1 cannot be loaded)`
- **Cause**: Windows PowerShell restricts unsigned script execution by default.
- **Fix**: Open PowerShell as Administrator and run:
  ```powershell
  Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
  ```

---

### 3. `Port 8081 is already in use`
- **Cause**: Another process or previous Expo server is using Metro's default port.
- **Fix**: Start Expo with clear cache on a fresh port:
  ```bash
  npx expo start --clear
  ```

---

### 4. `Android Emulator fails to launch or runs slowly`
- **Cause**: CPU Virtualization is disabled in your motherboard BIOS.
- **Fix**: Enable **Intel VT-x** or **AMD-V** in your PC's BIOS/UEFI settings, and check that **Windows Hypervisor Platform** is enabled in "Turn Windows features on or off".
