import pandas as pd
import numpy as np
import json

df = pd.read_csv('supermart_grocery_sales.csv')

# Parse date
df['Order Date Parsed'] = pd.to_datetime(df['Order Date'], format='mixed', dayfirst=True)
df['Year'] = df['Order Date Parsed'].dt.year
df['Month'] = df['Order Date Parsed'].dt.month
df['MonthYear'] = df['Order Date Parsed'].dt.strftime('%b %Y')
df['YearMonth'] = df['Order Date Parsed'].dt.strftime('%Y-%m')
df['Profit Margin'] = (df['Profit'] / df['Sales']) * 100

# Prepare compact records for frontend
records = []
for _, r in df.iterrows():
    records.append({
        "id": r['Order ID'],
        "customer": r['Customer Name'],
        "category": r['Category'],
        "subCategory": r['Sub Category'],
        "city": r['City'],
        "date": r['Order Date'],
        "parsedDate": r['YearMonth'],
        "year": int(r['Year']),
        "month": int(r['Month']),
        "region": r['Region'],
        "sales": round(float(r['Sales']), 2),
        "discount": round(float(r['Discount']), 2),
        "profit": round(float(r['Profit']), 2),
        "margin": round(float(r['Profit Margin']), 2),
        "state": r['State']
    })

# Compute static overall metrics
total_sales = float(df['Sales'].sum())
total_profit = float(df['Profit'].sum())
overall_margin = (total_profit / total_sales) * 100
total_orders = len(df)
avg_order_value = float(df['Sales'].mean())
avg_discount = float(df['Discount'].mean()) * 100

# Write to data.js as a window object so it works offline/locally without fetch/CORS errors
js_content = f"""// Supermart Grocery Sales Dataset & Precalculated Metrics
// Generated from supermart_grocery_sales.csv (9,994 transactions)
window.SUPERMART_DATA = {{
  metadata: {{
    projectName: "Supermart Grocery Sales Dashboard",
    author: "Ram (SapphireIQ Student Project)",
    totalRecords: {total_orders},
    state: "Tamil Nadu",
    currency: "INR",
    currencySymbol: "₹"
  }},
  staticKPIs: {{
    totalSales: {total_sales:.2f},
    totalProfit: {total_profit:.2f},
    overallMargin: {overall_margin:.2f},
    totalOrders: {total_orders},
    avgOrderValue: {avg_order_value:.2f},
    avgDiscount: {avg_discount:.2f},
    uniqueCustomers: {int(df['Customer Name'].nunique())},
    uniqueCities: {int(df['City'].nunique())},
    uniqueCategories: {int(df['Category'].nunique())},
    uniqueSubcategories: {int(df['Sub Category'].nunique())}
  }},
  orders: {json.dumps(records)}
}};
"""

with open('data.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"data.js generated successfully! Size: {len(js_content):,} chars. Records: {len(records):,}")
