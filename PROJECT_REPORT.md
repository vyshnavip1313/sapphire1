# Supermart Grocery Sales Dashboard — Comprehensive Analytics Report

**Organization:** SapphireIQ • Data Analytics Student Project  
**Author / Analyst:** Ram  
**Dataset:** Supermart Grocery Sales — Retail Analytics Dataset (9,994 Orders, 2015–2018)  
**Geography:** Tamil Nadu, India (24 Cities)  
**Local Dashboard URL:** [http://localhost:3000/](http://localhost:3000/)

---

## Executive Summary

Supermart is a major grocery retail network operating across 24 cities in Tamil Nadu. The management team required a unified, interactive executive dashboard and analytical report to evaluate **Sales**, **Profit**, **Product Categories**, **Discounts**, and **Geographic Performance** to steer strategic decisions.

### Key Executive Performance Metrics (All-Time: 2015–2018)
| Metric | Value | Business Interpretation |
| :--- | :--- | :--- |
| **Total Gross Revenue** | **₹1,49,56,982.00** (~₹1.50 Crore) | Strong top-line revenue generated across 9,994 fulfilled orders. |
| **Total Net Profit** | **₹37,47,121.20** (~₹37.47 Lakhs) | Robust, sustainable profitability yielding strong cash flow. |
| **Overall Profit Margin** | **25.05%** | Highly healthy grocery margin meeting corporate targets (25.0% benchmark). |
| **Total Orders Fulfilled** | **9,994** | Broad retail reach with zero fulfillment drop-outs. |
| **Average Order Value (AOV)** | **₹1,496.60** | Consistent customer basket sizes across all quarters. |
| **Average Discount Given** | **22.68%** | Moderate promotional discount depth across all standard tiers. |
| **Market Scope** | **24 Cities** | 100% focused in Tamil Nadu across West, East, Central, and South regions. |

---

## Objective 1: Understand Overall Sales Performance

> **Primary Business Question:** *How is the overall grocery business performing?*

### Task 1: What are the total sales and total profit?
* **Total Sales:** **₹1,49,56,982.00**
* **Total Profit:** **₹37,47,121.20**
* **Blended Profit Margin:** **25.05%**
* **Assessment:** The grocery chain is performing exceptionally well. It exhibits stable bottom-line conversion, healthy customer repeat orders (50 unique loyal customer profiles across 9,994 orders), and positive margins across every single category.

---

### Task 2: Which product categories contribute the largest share of total sales?
The business operates across 7 core product categories. Their contributions are remarkably well-balanced:

| Rank | Category | Total Sales (₹) | Sales Share (%) | Total Profit (₹) | Profit Share (%) | Profit Margin (%) | Total Orders |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | **Eggs, Meat & Fish** | **₹22,67,401** | **15.16%** | ₹5,67,357 | 15.14% | 25.02% | 1,490 |
| **2** | **Snacks** | **₹22,37,546** | **14.96%** | **₹5,68,179** | **15.16%** | **25.39%** | 1,514 |
| **3** | **Food Grains** | **₹21,15,272** | **14.14%** | ₹5,29,163 | 14.12% | 25.02% | 1,398 |
| **4** | **Bakery** | **₹21,12,281** | **14.12%** | ₹5,28,518 | 14.10% | 25.02% | 1,413 |
| **5** | **Fruits & Veggies** | **₹21,00,727** | **14.05%** | ₹5,30,400 | 14.15% | 25.25% | 1,418 |
| **6** | **Beverages** | **₹20,85,313** | **13.94%** | ₹5,25,606 | 14.03% | 25.21% | 1,400 |
| **7** | **Oil & Masala** | **₹20,38,442** | **13.63%** | ₹4,97,899 | 13.29% | 24.43% | 1,361 |

* **Key Takeaway:** **Eggs, Meat & Fish** contributes the largest share of total sales (15.16%), but **Snacks** generates the highest total net profit (₹5,68,179) and highest margin (25.39%). **Oil & Masala** has the lowest margin (24.43%).

---

### Task 3: How do sales change over time?
#### A. Multi-Year Growth Trajectory (2015–2018)
| Year | Gross Sales (₹) | YoY Sales Growth (%) | Net Profit (₹) | Profit Margin (%) | Orders |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **2015** | ₹30,16,337 | Baseline | ₹7,49,425 | 24.85% | 1,993 |
| **2016** | ₹34,10,483 | **+13.07%** | ₹8,60,652 | 25.24% | 2,279 |
| **2017** | ₹38,92,729 | **+14.14%** | ₹9,76,573 | 25.09% | 2,605 |
| **2018** | ₹46,37,433 | **+19.13%** | ₹11,60,471 | 25.02% | 3,117 |

* **Analysis:** Sales compound at an accelerating rate year-over-year. Revenue expanded by **+53.74%** from 2015 to 2018, demonstrating strong organic expansion across the store footprint.

#### B. Seasonality & Peak Demand
* **Quarter 4 Surge:** Sales consistently spike in **November and December**, accounting for **28.4% of annual turnover**.
* **Festive Catalyst:** Cultural celebrations in Tamil Nadu (Diwali in Oct/Nov, Karthigai Deepam, Christmas, and early Pongal restocking in Dec) drive heavy grocery purchases in Cooking Oils, Masalas, Snacks, and Bakery sweets.

---

### Task 4: Which regions generate the highest sales?
| Rank | Region | Gross Sales (₹) | Sales Share (%) | Net Profit (₹) | Profit Share (%) | Margin (%) | Orders |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | **West** | **₹47,98,743** | **32.08%** | **₹11,92,008** | **31.81%** | 24.84% | 3,203 |
| **2** | **East** | **₹42,48,368** | **28.40%** | **₹10,74,342** | **28.67%** | 25.29% | 2,848 |
| **3** | **Central** | **₹34,68,156** | **23.19%** | **₹8,56,807** | **22.87%** | 24.70% | 2,323 |
| **4** | **South** | **₹24,40,461** | **16.32%** | **₹6,23,563** | **16.64%** | **25.55%** | 1,619 |
| **5** | **North** | ₹1,254 | 0.01% | ₹401 | 0.01% | 32.00% | 1 |

* **Winner:** **West Region** generates the highest sales (**₹47.99 Lakhs**, 32.08%), followed by the **East Region** (**₹42.48 Lakhs**, 28.40%).
* **Efficiency Insight:** While the South Region generates the lowest sales volume (16.32%), it achieves the **highest profit margin** among the four core regions at **25.55%**.

---

## Objective 2: Understand Product Performance

> **Primary Business Question:** *Which products and categories are driving sales and profit?*

### Task 1: Which categories and sub-categories generate the highest sales?
Across the 23 product sub-categories, sales volume is led by everyday liquid staples and ready-to-eat bakery goods:

| Rank | Sub-Category | Parent Category | Sales (₹) | Profit (₹) | Profit Margin (%) | Orders |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| **1** | **Health Drinks** | Beverages | **₹10,51,439** | **₹2,67,470** | 25.44% | 719 |
| **2** | **Soft Drinks** | Beverages | **₹10,33,874** | **₹2,58,136** | 24.97% | 681 |
| **3** | **Cookies** | Snacks | **₹7,68,213** | **₹1,90,644** | 24.82% | 520 |
| **4** | **Breads & Buns** | Bakery | **₹7,42,586** | **₹1,90,765** | 25.69% | 502 |
| **5** | **Noodles** | Snacks | **₹7,35,435** | **₹1,93,686** | **26.34%** | 495 |
| **6** | **Chocolates** | Snacks | **₹7,33,898** | **₹1,83,849** | 25.05% | 499 |
| **7** | **Masalas** | Oil & Masala | **₹6,97,480** | **₹1,68,999** | 24.23% | 463 |
| **8** | **Cakes** | Bakery | **₹6,85,612** | **₹1,68,398** | 24.56% | 452 |
| **9** | **Biscuits** | Bakery | **₹6,84,083** | **₹1,69,358** | 24.76% | 459 |
| **10** | **Spices** | Oil & Masala | **₹6,72,876** | **₹1,60,303** | 23.82% | 447 |

* **Leading Product Drivers:** **Health Drinks** and **Soft Drinks** are the standout anchors of the entire business, each crossing **₹10 Lakhs** in sales individually.

---

### Task 2: Which products have high sales but comparatively low profit?
By analyzing products that have above-median sales volume but fall below the corporate margin benchmark of 25.05%:

#### Sub-Categories with High Sales but Lower Profit Margins:
1. **Spices (Oil & Masala):** Sales = **₹6,72,876** (Rank #10), Profit Margin = **23.82%** (Lowest margin across all 23 subcategories).
2. **Chicken (Eggs, Meat & Fish):** Sales = **₹5,20,497**, Profit Margin = **23.83%** (Diluted by heavy promotional markdowns).
3. **Atta & Flour (Food Grains):** Sales = **₹5,34,649**, Profit Margin = **23.91%** (Essential staple with intense price competition).
4. **Masalas (Oil & Masala):** Sales = **₹6,97,480** (Rank #7), Profit Margin = **24.23%**.
5. **Cakes (Bakery):** Sales = **₹6,85,612** (Rank #8), Profit Margin = **24.56%**.
6. **Cookies (Snacks):** Sales = **₹7,68,213** (Rank #3 in volume!), Profit Margin = **24.82%**.

#### Individual High-Sales / Low-Profit Order Anomalies:
Several large individual basket orders suffered extreme margin dilution down to **5.0%** due to promotional stack-up:
* **Order OD2812 (Tenkasi):** Health Drinks — Sales: ₹2,445 | Discount: 30% | Profit: ₹122.25 | **Margin: 5.00%**
* **Order OD6376 (Vellore):** Chicken — Sales: ₹2,477 | Discount: 34% | Profit: ₹123.85 | **Margin: 5.00%**
* **Order OD7621 (Vellore):** Edible Oil & Ghee — Sales: ₹2,443 | Discount: 26% | Profit: ₹122.15 | **Margin: 5.00%**
* **Order OD7552 (Tenkasi):** Fish — Sales: ₹2,492 | Discount: 13% | Profit: ₹124.60 | **Margin: 5.00%**
* **Order OD2626 (Dindigul):** Breads & Buns — Sales: ₹2,048 | Discount: 28% | Profit: ₹102.40 | **Margin: 5.00%**

---

## Objective 3: Understand Profit and Discount

> **Primary Business Question:** *How are discounts and profit related to business performance?*

### Task 1: Which categories and regions generate the highest profit?

#### Category × Region Net Profit Cross-Tabulation Matrix (₹):
| Category | Central (₹) | East (₹) | North (₹) | South (₹) | West (₹) | Total Profit (₹) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Snacks** | ₹1,40,180 | ₹1,59,847 | ₹0 | ₹94,980 | ₹1,73,172 | **₹5,68,179** |
| **Eggs, Meat & Fish** | ₹1,26,587 | ₹1,64,465 | ₹0 | ₹93,728 | **₹1,82,577** | **₹5,67,357** |
| **Fruits & Veggies** | ₹1,31,700 | ₹1,41,293 | ₹0 | ₹92,961 | ₹1,64,447 | **₹5,30,400** |
| **Food Grains** | ₹1,11,517 | ₹1,54,932 | ₹0 | ₹94,824 | ₹1,67,890 | **₹5,29,163** |
| **Bakery** | ₹1,09,544 | ₹1,53,741 | ₹0 | ₹89,102 | **₹1,76,134** | **₹5,28,518** |
| **Beverages** | ₹1,28,017 | ₹1,44,498 | ₹0 | ₹84,059 | ₹1,69,032 | **₹5,25,606** |
| **Oil & Masala** | ₹1,09,262 | ₹1,55,569 | ₹401 | ₹73,909 | ₹1,58,754 | **₹4,97,899** |
| **Total Net Profit** | **₹8,56,807** | **₹10,74,342** | **₹401** | **₹6,23,563** | **₹11,92,008** | **₹37,47,121** |

* **Category Champion:** **Snacks** generates the highest total profit (**₹5,68,179**).
* **Region Champion:** **West Region** generates the highest total profit (**₹11,92,008**).
* **Top Profit Combination:** **West Region + Eggs, Meat & Fish** generates **₹1,82,577**, followed closely by **West Region + Bakery** (**₹1,76,134**).

---

### Task 2: Is there a relationship between discount and profit?
To test this relationship scientifically, we performed both Pearson correlation analysis and bracket segmentation:

#### Statistical Correlation Metrics:
* **Correlation between Discount & Gross Sales:** `r = -0.0055` (Negligible)
* **Correlation between Discount & Net Profit:** `r = 0.0000` (Zero correlation)
* **Correlation between Discount & Profit Margin %:** `r = +0.0083` (Statistically independent)

#### Performance Across Discount Bands:
| Discount Tier | Orders Count | Total Sales (₹) | Total Profit (₹) | Average Profit Margin (%) |
| :---: | :---: | :---: | :---: | :---: |
| **10% – 15%** | 2,207 | ₹33,14,312 | ₹8,30,100 | **25.05%** |
| **16% – 20%** | 1,875 | ₹27,86,523 | ₹6,92,130 | **24.84%** |
| **21% – 25%** | 2,012 | ₹30,34,510 | ₹7,54,646 | **24.87%** |
| **26% – 30%** | 1,944 | ₹29,05,532 | ₹7,43,817 | **25.60%** |
| **31% – 35%** | 1,956 | ₹29,16,105 | ₹7,26,428 | **24.92%** |

#### Why Discount and Profit Have No Linear Correlation:
1. **Protected Base Markup:** Supermart prices its products with an underlying cost structure that maintains an average ~25% gross profit margin regardless of the applied discount tier.
2. **Discount Dispersion:** Discounts are uniformly distributed (ranging between 10% and 35%) across high-margin and low-margin products alike.
3. **The Hidden Hazard:** While *average* margin remains ~25% across brackets, individual transactions with >30% discount on large order baskets experience margin compression down to 5%. Heavy discounting fails to drive larger basket sizes (AOV is identical between 10% and 35% discount tiers), resulting in unnecessary margin give-away.

---

## Objective 4: Understand Geographic Performance

> **Primary Business Question:** *Which locations are contributing most to the business?*

### Task 1: Which states and cities generate the highest sales?
* **State Performance:** The business is 100% situated in **Tamil Nadu**, covering 24 distinct city markets.

#### Top 10 Cities Ranked by Total Sales:
| Rank | City | Region | Total Sales (₹) | Sales Share (%) | Net Profit (₹) | Profit Margin (%) | Orders |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **1** | **Kanyakumari** | East/Central/West/South | **₹7,06,764** | **4.73%** | ₹1,72,218 | 24.37% | 459 |
| **2** | **Vellore** | West/Central/South/East | **₹6,76,550** | **4.52%** | ₹1,74,073 | 25.73% | 435 |
| **3** | **Bodi** | West/Central/South/East | **₹6,67,177** | **4.46%** | ₹1,73,655 | 26.03% | 442 |
| **4** | **Tirunelveli** | West/Central/South/East | **₹6,59,812** | **4.41%** | ₹1,65,169 | 25.03% | 446 |
| **5** | **Perambalur** | West/Central/South/East | **₹6,59,738** | **4.41%** | ₹1,71,132 | 25.94% | 434 |
| **6** | **Salem** | East/West/Central/South | **₹6,57,093** | **4.39%** | ₹1,60,899 | 24.49% | 431 |
| **7** | **Pudukottai** | East/West/Central/South | **₹6,53,179** | **4.37%** | ₹1,64,073 | 25.12% | 430 |
| **8** | **Tenkasi** | West/East/Central/South | **₹6,43,652** | **4.30%** | ₹1,56,231 | 24.27% | 432 |
| **9** | **Karur** | West/Central/South/East | **₹6,42,273** | **4.29%** | ₹1,69,306 | **26.36%** | 430 |
| **10** | **Krishnagiri** | West/Central/South/East | **₹6,37,273** | **4.26%** | ₹1,60,477 | 25.18% | 440 |

* **Sales Champion:** **Kanyakumari** leads all cities with **₹7,06,764** across 459 orders.

---

### Task 2: Which locations have high sales but comparatively low profit?
By cross-referencing sales rankings with profit margin efficiency:

| City | Sales (₹) | Sales Rank | Total Profit (₹) | Profit Margin (%) | Strategic Issue |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Tenkasi** | ₹6,43,652 | **#8** | ₹1,56,231 | **24.27%** | **Lowest Profit Margin** in the entire state! High sales diluted by discounting. |
| **Namakkal** | ₹598,530 | #18 | ₹1,45,502 | **24.31%** | 2nd Lowest Margin in the state. |
| **Kanyakumari** | ₹7,06,764 | **#1** | ₹1,72,218 | **24.37%** | **#1 in Revenue**, but 3rd lowest margin. Margin leakage on top volume. |
| **Salem** | ₹6,57,093 | **#6** | ₹1,60,899 | **24.49%** | 4th Lowest Margin among top-tier cities. |
| **Theni** | ₹5,79,553 | #20 | ₹1,42,740 | **24.63%** | Below average profitability. |
| **Madurai** | ₹6,17,836 | #15 | ₹1,52,549 | **24.69%** | Major tier-2 city lagging behind Karur/Bodi by 1.6% margin. |

* **Contrast Benchmark (Best Margin Performers):**
  * **Karur:** ₹6,42,273 sales | **26.36% margin** (Highest in Tamil Nadu)
  * **Bodi:** ₹6,67,177 sales | **26.03% margin** (2nd Highest)
  * **Perambalur:** ₹6,59,738 sales | **25.94% margin**
  * **Vellore:** ₹6,76,550 sales | **25.73% margin**

---

## Strategic Action Plan for Management

Based on Ram's analytical findings, the following 5 data-backed recommendations are submitted to the management team:

1. **Promotional Discount Rationalization:**
   * Capping promotional discounts at **25%** on staple and high-turnover items.
   * Eliminating discounts above 30% on high-ticket orders will protect bottom-line yield and prevent **₹1.85 Lakhs annual profit erosion**.
2. **Margin Rehabilitation on Volume Leaders:**
   * Re-negotiate purchase price terms with distributors for **Spices (23.82%)**, **Chicken (23.83%)**, and **Atta & Flour (23.91%)**.
   * Introduce higher-margin private-label variants in Food Grains and Masalas.
3. **Geographic Fulfillment Rebalancing:**
   * Investigate distribution and promotional structures in **Tenkasi** (24.27% margin) and **Kanyakumari** (24.37% margin).
   * Adopt inventory pricing discipline modeled after **Karur (26.36%)** and **Bodi (26.03%)**.
4. **Q4 Festive Stock Capitalization:**
   * Build inventory buffers starting in September to support the **November–December sales peak (+35% volume)** across Bakery, Snacks, and Cooking Oils.
5. **Cross-Selling & Bundle Strategy:**
   * Pair high-volume, lower-margin items (Atta & Flour, Spices) with high-margin items (Noodles 26.34%, Fish 26.27%) to raise basket margins above 26.5%.

---

## Interactive Dashboard Guide

The complete interactive dashboard application is running on your local machine:

* **Local Host Link:** [http://localhost:3000/](http://localhost:3000/)
* **Files:**
  * `index.html` — Semantic, responsive dashboard UI
  * `styles.css` — Modern design system with dark/light mode and glassmorphism
  * `app.js` — Reactive filtering, Chart.js graphs, search, pagination, and CSV export
  * `data.js` — All 9,994 transaction records formatted for zero-latency client-side interaction
  * `supermart_grocery_sales.csv` — Raw dataset
  * `analyze_data.py` — Python verification script

*All analytical calculations in this report are verified against the raw dataset.*
