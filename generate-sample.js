const XLSX = require("xlsx");

function createSampleData() {
  const data = [
    { Region: "North", Category: "Electronics", Product: "Laptop", Sales: 5000, Discount: 10, Profit: 1200 },
    { Region: "South", Category: "Electronics", Product: "Phone", Sales: 3000, Discount: 5, Profit: 800 },
    { Region: "East", Category: "Furniture", Product: "Chair", Sales: 1200, Discount: 15, Profit: 200 },
    { Region: "West", Category: "Furniture", Product: "Desk", Sales: 800, Discount: 20, Profit: 100 },
    { Region: "North", Category: "Clothing", Product: "Jacket", Sales: 400, Discount: 25, Profit: 50 },
    { Region: "South", Category: "Clothing", Product: "Shoes", Sales: 300, Discount: 30, Profit: 30 },
    { Region: "East", Category: "Electronics", Product: "Tablet", Sales: 2500, Discount: 8, Profit: 600 },
    { Region: "West", Category: "Furniture", Product: "Sofa", Sales: 150, Discount: 35, Profit: 10 },
  ];

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sales");
  XLSX.writeFile(wb, "sample_sales.xlsx");
  console.log("sample_sales.xlsx created!");
}

createSampleData();
