# 📦 InvenTrack: Enterprise Inventory Intelligence

InvenTrack is a high-end, production-ready Inventory Management System built on the **MERN** stack (MongoDB, Express, React, Node.js). Designed for administrative excellence, it combines state-of-the-art interactive data visualizations, predictive machine learning diagnostics, and seamless, one-command automation.

---

## 🚀 System Architecture & How It Works

InvenTrack is structured as a decoupled full-stack application that integrates seamlessly:

```mermaid
graph TD
    A[React Frontend] -->|JWT Auth Requests| B[Express REST API]
    B -->|Mongoose Queries| C[MongoDB]
    B -->|Automatic Check| D{DB Empty?}
    D -->|Yes| E[seed.js Refactored Seeder]
    D -->|No| F[Regular API Service]
```

### 1. Unified Setup & Startup (`npm start`)
We have automated the full-stack setup down to a single command. Executing `npm start` in the root folder will:
- Run `npm install` in the **Root**, **Backend**, and **Frontend** directories in sequence.
- Concurrently boot the Express backend server (defaulting to port `5000`) and the Vite React app (defaulting to port `5173`).

### 2. Automatic Database Seeding
Upon server connection, InvenTrack checks if the database contains any users. If it detects a blank slate (`count === 0`), it automatically triggers the modular `seed.js` script to populate the MongoDB database with realistic categories, products, inventory audit logs, past order histories, and the pre-configured quick-login accounts.

### 3. JWT-Based Role Authentication
Users log in securely using JSON Web Tokens (JWT). Roles (**Admin**, **Manager**, and **Staff**) are attached to the secure token payload, letting the frontend route views dynamically and authorize secure access.

---

## 📈 Admin Dashboard Metric Dictionary

The **Intelligence Console** inside the Admin Workspace (`/admin`) serves as a central cockpit for real-time supply chain analytics, ML diagnostics, and stock optimization. Below is the precise meaning and logic behind each dashboard element:

```
+--------------------------------------------------------------------------------+
|                             INTELLIGENCE CONSOLE                              |
|   [7D] [30D] [1Y] Time Window Filters                                          |
+--------------------------------------------------------------------------------+
|  🧠 MACHINE LEARNING CARD                                                      |
|   - Model Accuracy (R²)     - Forecast Growth     - Anomaly Density  - Volatility|
+--------------------------------------------------------------------------------+
|  📊 PRIMARY KPI GRID                                                           |
|   - Net Profit & Margin     - Gross Revenue       - Order Volume    - Return Rate|
+--------------------------------------------------------------------------------+
|  📈 PROFIT & REVENUE VELOCITY CHART (Predictive Analytics Area)                 |
+--------------------------------------------------------------------------------+
|  💡 COGNITIVE INSIGHTS    |  🥧 PROFIT POTENTIAL  |  📦 REPLENISHMENT ENGINE   |
|   - Safety Stock Warnings  |   - Margins by Category|   - Priority Stock Suggestions|
+--------------------------------------------------------------------------------+
|  🎯 CATEGORY RADAR        |  🔄 FULFILLMENT STATUS|  📊 PRODUCT VELOCITY       |
|   - Stock vs Sales balance |   - Order Lifecycles   |   - Top-Selling SKUs       |
+--------------------------------------------------------------------------------+
```

### ⏱️ Time-Window Filters (`7D`, `30D`, `1Y`)
Located at the top right of the console, these buttons dynamically filter the entire underlying transaction dataset:
- **`7D`**: Analyzes only the past 7 days of order history. Excellent for short-term velocity.
- **`30D`**: The default window; analyzes the past 30 days to extract monthly run-rates.
- **`1Y`**: Broad scale analysis covering the past 365 days, ideal for detecting macro-trends and seasonality.
- *Clicking a filter triggers a cascading recalculation across every single visual chart and ML metric.*

---

### 🧠 1. Machine Learning Intelligence Card
Powered by an active **Linear Regression Engine (v4.2)** running on the client side:
*   **Model Accuracy ($R^2$ Confidence)**: The statistical coefficient of determination ($R^2$) indicating how well the linear regression line fits the historical revenue data points. Higher values indicate highly predictable sales patterns.
*   **Forecast Growth**: The percentage growth or decline projected for the next 7 days, calculated by extending the slope of the regression line.
*   **Anomaly Density**: The percentage of historical revenue data points that lie more than **2 standard deviations** ($2\sigma$) away from the running mean. High density signals irregular market disruptions or highly volatile sales spikes.
*   **Demand Volatility**: The coefficient of variation of daily sales volume, illustrating the predictability of replenishment cycles.

---

### 📊 2. Primary KPI Grid
*   **Net Profit**: Cumulative completed earnings (Delivered order sales price minus item cost price). A dynamic margin indicator shows the overall net profitability percentage.
*   **Gross Revenue**: Sum of total sales transactions within the selected window. Includes a dynamic progress percentage comparing it to standard velocity targets.
*   **Order Volume**: Total number of individual orders placed.
*   **Return Rate**: Percentage of completed transactions that resulted in returns. A key indicator of inventory quality control.

---

### 📈 3. Profit & Revenue Velocity (Composed Chart)
A multi-dimensional visualization combining:
-   **Area Chart (Indigo)**: Total daily Gross Revenue.
-   **Line Chart (Emerald)**: Daily Net Profit, with distinct data points for visual audit.
-   **Bar Chart (Purple)**: Daily transaction volume (orders) represented along a secondary Y-axis (right) to avoid scaling distortion.
-   *Includes predictive hover tooltips that dynamically adapt text color to match light/dark contrast standards.*

---

### 💡 4. Cognitive Insights (Smart Recommendations Panel)
An automated advice engine that uses heuristics to generate action items:
*   **Net Margin Status**: Alerts you whether your operational margin is above or below normal baseline averages.
*   **Safety Threshold Warnings**: Counts and flags products whose current stock levels are below their minimum threshold, warning of stockouts in 72 hours.
*   **Loss Prevention Alerts**: Automatically scans and lists items selling below their cost price, prompting price optimizations.
*   *Note: Styled with dedicated light/dark backgrounds to ensure perfect text readability.*

---

### 🥧 5. Profit Potential by Category (Donut Chart)
A clean, colorful donut chart segmenting your inventory value:
-   Illustrates the profit margin contribution potential of each stock category.
-   Helps managers identify which stock segments hold the highest cash conversion rates.

---

### 📦 6. Replenishment Engine (Suggestions List)
A smart restocking card that automatically computes:
-   Which items need immediate reordering.
-   The exact **suggested quantity** to buy to hit target safety margins.
-   **High/Medium Priority** sorting based on the level of depletion.

---

### 🎯 7. Category Radar (Balanced Metric Radar)
A modern radar chart mapping performance metrics:
-   **Revenue Potential** (Indigo Area) vs. **Stock Density** (Emerald Area) mapped across active categories (Electronics, Fashion, Books, etc.).
-   Helps developers identify if stock distribution is aligned with sales velocities.
-   *Features a theme-sensitive Legend and a adjusted radius of 70% to prevent overlapping with labels.*

---

### 🔄 8. Fulfillment Status (Radial Bar Chart)
A sleek concentric radial chart mapping completed and pending transactions:
-   Each ring represents an order state: **Pending** (Amber), **Shipped** (Indigo), **Delivered** (Emerald), and **Returned** (Rose).
-   Provides an instant visualization of bottlenecked items in the pipeline.

---

### 📊 9. Product Velocity (Horizontal Bar Chart)
-   Displays the top 5 highest-selling products by total quantity sold.
-   Useful for high-velocity item placement inside physical warehouses.

---

## 🌓 Design & Accessibility Standard
InvenTrack enforces a strict **"Aesthetics of Efficiency"** standard:
-   **Contrast Guard**: The console utilizes a dynamic theme state (`isDarkMode`) so that tooltips, grid lines, radial bar labels, and radar grids dynamically shift text colors between `#f8fafc` (pure dark mode slate) and `#475569` (high-contrast light mode slate) to eliminate eye strain.
-   **OLED Dark Mode First**: Optimizes true dark mode black levels to fit enterprise dark terminals.
-   **Light Mode Depth**: Uses soft borders and deep shadows (`.premium-card`) to segment information elegantly without cluttering the viewport.

---

*Built with passion for next-gen administrative efficiency by Satyam Rana*
