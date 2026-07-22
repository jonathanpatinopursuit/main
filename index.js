const xlsx = require("xlsx");
const path = require("path");

const filePath = path.join(__dirname, "sales.xlsx");
const workbook = xlsx.readFile(filePath);

const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];

const rows = xlsx.utils.sheet_to_json(sheet);

console.log(rows);
