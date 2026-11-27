import pandas as pd
import numpy as np
import json

# Load dataset
df = pd.read_csv('supermart_grocery_sales.csv')

print(f"Dataset shape: {df.shape}")
print("Columns:", df.columns.tolist())
print(df.head())

# Clean dates
# Some dates are DD-MM-YYYY, some M/D/YYYY
df['Order Date Parsed'] = pd.to_datetime(df['Order Date'], format='mixed', dayfirst=True)
df['Year'] = df['Order Date Parsed'].dt.year
df['Month'] = df['Order Date Parsed'].dt.month
df['MonthYear'] = df['Order Date Parsed'].dt.to_period('M').astype(str)
df['YearMonthSort'] = df['Order Date Parsed'].dt.strftime('%Y-%m')
df['MonthName'] = df['Order Date Parsed'].dt.strftime('%b')
df['Profit Margin'] = (df['Profit'] / df['Sales']) * 100

# 1. Overall Performance
total_sales = float(df['Sales'].sum())
total_profit = float(df['Profit'].sum())
overall_margin = (total_profit / total_sales) * 100
total_orders = len(df)
avg_order_value = float(df['Sales'].mean())
avg_discount = float(df['Discount'].mean()) * 100
unique_customers = int(df['Customer Name'].nunique())
unique_cities = int(df['City'].nunique())
unique_categories = int(df['Category'].nunique())
unique_subcategories = int(df['Sub Category'].nunique())

import sys
sys.stdout.reconfigure(encoding='utf-8')

print("\n--- OVERALL METRICS ---")
print(f"Total Sales: Rs. {total_sales:,.2f}")
print(f"Total Profit: Rs. {total_profit:,.2f}")
print(f"Overall Profit Margin: {overall_margin:.2f}%")
print(f"Total Orders: {total_orders:,}")
print(f"Average Order Value: Rs. {avg_order_value:,.2f}")
print(f"Average Discount: {avg_discount:.2f}%")
print(f"Unique Customers: {unique_customers}")
print(f"Unique Cities: {unique_cities}")

# 2. Objective 1: Sales Performance
# A. Product Categories Share of Total Sales
cat_perf = df.groupby('Category').agg(
    Sales=('Sales', 'sum'),
    Profit=('Profit', 'sum'),
    Orders=('Order ID', 'count'),
    Avg_Discount=('Discount', 'mean')
).reset_index()
cat_perf['Sales_Share_Pct'] = (cat_perf['Sales'] / total_sales) * 100
cat_perf['Profit_Share_Pct'] = (cat_perf['Profit'] / total_profit) * 100
cat_perf['Profit_Margin_Pct'] = (cat_perf['Profit'] / cat_perf['Sales']) * 100
cat_perf = cat_perf.sort_values(by='Sales', ascending=False)

print("\n--- CATEGORY PERFORMANCE ---")
print(cat_perf)

# B. Sales Over Time (Yearly and Monthly)
yearly_perf = df.groupby('Year').agg(
    Sales=('Sales', 'sum'),
    Profit=('Profit', 'sum'),
    Orders=('Order ID', 'count')
).reset_index().sort_values('Year')
yearly_perf['Profit_Margin_Pct'] = (yearly_perf['Profit'] / yearly_perf['Sales']) * 100
yearly_perf['YoY_Sales_Growth'] = yearly_perf['Sales'].pct_change() * 100

monthly_trend = df.groupby(['YearMonthSort']).agg(
    Sales=('Sales', 'sum'),
    Profit=('Profit', 'sum'),
    Orders=('Order ID', 'count')
).reset_index().sort_values('YearMonthSort')
monthly_trend['Profit_Margin_Pct'] = (monthly_trend['Profit'] / monthly_trend['Sales']) * 100

# Month seasonality (aggregated across all years)
seasonality = df.groupby('Month').agg(
    Sales=('Sales', 'sum'),
    Profit=('Profit', 'sum'),
    Orders=('Order ID', 'count')
).reset_index().sort_values('Month')
month_map = {1:'Jan', 2:'Feb', 3:'Mar', 4:'Apr', 5:'May', 6:'Jun', 7:'Jul', 8:'Aug', 9:'Sep', 10:'Oct', 11:'Nov', 12:'Dec'}
seasonality['Month_Name'] = seasonality['Month'].map(month_map)

# C. Regions Performance
region_perf = df.groupby('Region').agg(
    Sales=('Sales', 'sum'),
    Profit=('Profit', 'sum'),
    Orders=('Order ID', 'count'),
    Avg_Discount=('Discount', 'mean')
).reset_index()
region_perf['Sales_Share_Pct'] = (region_perf['Sales'] / total_sales) * 100
region_perf['Profit_Share_Pct'] = (region_perf['Profit'] / total_profit) * 100
region_perf['Profit_Margin_Pct'] = (region_perf['Profit'] / region_perf['Sales']) * 100
region_perf = region_perf.sort_values(by='Sales', ascending=False)

print("\n--- REGIONAL PERFORMANCE ---")
print(region_perf)

# 3. Objective 2: Product & Category Performance
# Sub-category breakdown
subcat_perf = df.groupby(['Category', 'Sub Category']).agg(
    Sales=('Sales', 'sum'),
    Profit=('Profit', 'sum'),
    Orders=('Order ID', 'count'),
    Avg_Sales=('Sales', 'mean'),
    Avg_Discount=('Discount', 'mean')
).reset_index()
subcat_perf['Profit_Margin_Pct'] = (subcat_perf['Profit'] / subcat_perf['Sales']) * 100
subcat_perf['Sales_Share_Pct'] = (subcat_perf['Sales'] / total_sales) * 100
subcat_perf = subcat_perf.sort_values('Sales', ascending=False)

# Products/Sub-categories with High Sales but Comparatively Low Profit Margin
# Compare to average margin
avg_subcat_margin = subcat_perf['Profit_Margin_Pct'].mean()
median_sales = subcat_perf['Sales'].median()

# Identify subcategories with high sales and lower profit margins
subcat_perf['Sales_Rank'] = subcat_perf['Sales'].rank(ascending=False)
subcat_perf['Profit_Margin_Rank'] = subcat_perf['Profit_Margin_Pct'].rank(ascending=True) # 1 = lowest margin
subcat_perf['High_Sales_Low_Profit'] = (subcat_perf['Sales'] > median_sales) & (subcat_perf['Profit_Margin_Pct'] < overall_margin)

print("\n--- TOP SUB-CATEGORIES BY SALES ---")
print(subcat_perf[['Category', 'Sub Category', 'Sales', 'Profit', 'Profit_Margin_Pct']].head(10))

# 4. Objective 3: Profit and Discount Relationship
# A. Category and Region Profit Cross-tabulation
cat_region_profit = df.pivot_table(index='Category', columns='Region', values='Profit', aggfunc='sum', fill_value=0)
cat_region_sales = df.pivot_table(index='Category', columns='Region', values='Sales', aggfunc='sum', fill_value=0)
cat_region_margin = (cat_region_profit / cat_region_sales) * 100

print("\n--- PROFIT BY CATEGORY & REGION ---")
print(cat_region_profit)

# B. Discount vs Profit Relationship
corr_discount_profit = float(df['Discount'].corr(df['Profit']))
corr_discount_sales = float(df['Discount'].corr(df['Sales']))
corr_discount_margin = float(df['Discount'].corr(df['Profit Margin']))

# Discount Bins
bins = [0.09, 0.15, 0.20, 0.25, 0.30, 0.36]
labels = ['10% - 15%', '16% - 20%', '21% - 25%', '26% - 30%', '31% - 35%']
df['Discount_Band'] = pd.cut(df['Discount'], bins=bins, labels=labels)

discount_band_analysis = df.groupby('Discount_Band', observed=False).agg(
    Orders=('Order ID', 'count'),
    Total_Sales=('Sales', 'sum'),
    Total_Profit=('Profit', 'sum'),
    Avg_Sales=('Sales', 'mean'),
    Avg_Profit=('Profit', 'mean'),
    Avg_Discount=('Discount', 'mean')
).reset_index()
discount_band_analysis['Profit_Margin_Pct'] = (discount_band_analysis['Total_Profit'] / discount_band_analysis['Total_Sales']) * 100

print("\n--- DISCOUNT BAND ANALYSIS ---")
print(discount_band_analysis)
print(f"Correlation between Discount and Profit: {corr_discount_profit:.4f}")
print(f"Correlation between Discount and Profit Margin: {corr_discount_margin:.4f}")

# 5. Objective 4: Geographic Performance
# State & City
state_perf = df.groupby('State').agg(
    Sales=('Sales', 'sum'),
    Profit=('Profit', 'sum'),
    Orders=('Order ID', 'count')
).reset_index()
state_perf['Profit_Margin_Pct'] = (state_perf['Profit'] / state_perf['Sales']) * 100

city_perf = df.groupby(['City', 'Region']).agg(
    Sales=('Sales', 'sum'),
    Profit=('Profit', 'sum'),
    Orders=('Order ID', 'count'),
    Avg_Discount=('Discount', 'mean')
).reset_index()
city_perf['Sales_Share_Pct'] = (city_perf['Sales'] / total_sales) * 100
city_perf['Profit_Margin_Pct'] = (city_perf['Profit'] / city_perf['Sales']) * 100
city_perf = city_perf.sort_values('Sales', ascending=False)

city_median_sales = city_perf['Sales'].median()
city_perf['High_Sales_Low_Profit'] = (city_perf['Sales'] > city_median_sales) & (city_perf['Profit_Margin_Pct'] < overall_margin)

print("\n--- TOP 10 CITIES BY SALES ---")
print(city_perf[['City', 'Region', 'Sales', 'Profit', 'Profit_Margin_Pct', 'High_Sales_Low_Profit']].head(10))

# Convert to JSON for dashboard consumption
summary_data = {
    "kpis": {
        "total_sales": total_sales,
        "total_profit": total_profit,
        "overall_margin": round(overall_margin, 2),
        "total_orders": total_orders,
        "avg_order_value": round(avg_order_value, 2),
        "avg_discount": round(avg_discount, 2),
        "unique_customers": unique_customers,
        "unique_cities": unique_cities,
        "unique_categories": unique_categories,
        "unique_subcategories": unique_subcategories
    },
    "categories": cat_perf.to_dict(orient='records'),
    "subcategories": subcat_perf.to_dict(orient='records'),
    "regions": region_perf.to_dict(orient='records'),
    "yearly": yearly_perf.to_dict(orient='records'),
    "monthly_trend": monthly_trend.to_dict(orient='records'),
    "seasonality": seasonality.to_dict(orient='records'),
    "discount_analysis": {
        "correlation_discount_profit": round(corr_discount_profit, 4),
        "correlation_discount_margin": round(corr_discount_margin, 4),
        "bands": discount_band_analysis.to_dict(orient='records')
    },
    "cities": city_perf.to_dict(orient='records'),
    "cat_region_matrix": {
        "categories": cat_region_profit.index.tolist(),
        "regions": cat_region_profit.columns.tolist(),
        "profit": cat_region_profit.values.tolist(),
        "sales": cat_region_sales.values.tolist(),
        "margin": np.round(cat_region_margin.values, 2).tolist()
    }
}

with open('dashboard_data.json', 'w', encoding='utf-8') as f:
    json.dump(summary_data, f, indent=2)

print("\nAnalysis complete! Saved 'dashboard_data.json'")
