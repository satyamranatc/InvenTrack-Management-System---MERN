# InvenTrack - Windows Setup Guide 🚀

This comprehensive guide details how to install the required environment dependencies and set up the **InvenTrack** Inventory Management System on Microsoft Windows.

---

## 🛠️ Step 1: Install Node.js
Node.js is the JavaScript runtime required to execute both the frontend and backend servers.

1. **Download the Installer**:
   - Go to the official [Node.js Download Page](https://nodejs.org/).
   - Download the **LTS (Long Term Support)** installer for **Windows (.msi)** (64-bit is recommended).

2. **Run the Installer**:
   - Double-click the downloaded `.msi` file.
   - Click **Next** through the setup wizard.
   - Accept the license agreement.
   - Leave the default installation path (`C:\Program Files\nodejs\`) and click **Next**.
   - Make sure **"Add to PATH"** is selected (this is enabled by default) so you can run Node commands from any command prompt.
   - Finish the installation and restart your computer if prompted.

3. **Verify Node.js Installation**:
   - Open **Command Prompt** (`cmd`) or **PowerShell**.
   - Type the following commands to verify they return version numbers:
     ```bash
     node -v
     npm -v
     ```

---

## 🍃 Step 2: Install MongoDB Community Server
MongoDB is the NoSQL database engine used by InvenTrack to store enterprise data.

1. **Download the Database Engine**:
   - Go to the [MongoDB Community Server Download Center](https://www.mongodb.com/try/download/community).
   - Select **Windows** as the platform and download the **MSI** package.

2. **Run the Installer**:
   - Run the downloaded MongoDB `.msi` installer.
   - Accept the license agreement and select **"Complete"** setup type.
   - **Service Configuration**: Ensure **"Run service as a Network Service user"** is selected. This allows MongoDB to start automatically in the background every time Windows boots!
   - **MongoDB Compass**: Make sure the box for **"Install MongoDB Compass"** is checked. MongoDB Compass is a powerful visual interface to view and modify your database collections.
   - Click **Install** and grant administrator permissions if Windows asks.

3. **Verify MongoDB Service is Running**:
   - By default, the MongoDB service starts automatically.
   - Open **MongoDB Compass** from your Start menu.
   - Click the **Connect** button with the default connection string: `mongodb://localhost:27017`
   - If it connects successfully, MongoDB is ready!

---

## 💻 Step 3: Open the Project and Run in One Go!
We have simplified the installation and startup process into a single command that handles everything:

1. **Open your Terminal**:
   - Open **VS Code**, then open the terminal using `` Ctrl + ` ``.
   - Or open **Command Prompt** / **PowerShell** and navigate to your project directory:
     ```cmd
     cd C:\path\to\InvenTrack
     ```

2. **Start the Single-Command Setup**:
   - Run the following command from the root of the project:
     ```bash
     npm start
     ```

### 🔍 What does `npm start` do?
1. **Automatic Dependency Installation**: It automatically downloads and installs all necessary packages in the root directory, the backend folder, and the frontend folder in sequence.
2. **Launch Concurrently**: It initiates both the backend Node server and the React/Vite development server at the same time.
3. **Automatic Seeding**: The server will automatically detect if MongoDB is empty. If it has no users or items, it will run the seeding script (`seed.js`) automatically to populate the database with categories, products, orders, activity logs, and the demo test accounts!

---

## 🔑 Step 4: Quick Access Demo Accounts
Once the app is running (the frontend is typically hosted on `http://localhost:5173`), go to the Login screen. You will see a beautiful **"Quick Access Keys"** section inside the login card containing cards for:

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@inventrack.com` | `admin123` | Full administrative control, all intelligence charts, categories, inventory management |
| **Manager** | `manager@inventrack.com` | `manager123` | Stock replenishment, supply chain control, logs, products |
| **Staff** | `staff@inventrack.com` | `staff123` | Standard operations, view order volume and catalogs |

*Clicking any of these Quick Access cards will instantly fill in the email and password fields for seamless testing!*

---

## ⚠️ Troubleshooting Common Issues on Windows

### 1. `Execution_Policies` Error in PowerShell
If you try to run commands and get an execution policy warning, run PowerShell as Administrator and execute:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope LocalMachine
```
Type `Y` and press Enter, then try running your command again.

### 2. MongoDB connection fails (`ECONNREFUSED 127.0.0.1:27017`)
- Press `Win + R`, type `services.msc`, and press Enter.
- Scroll down to find **MongoDB Server (MongoDB)**.
- If the status is not "Running", right-click it and click **Start**.
