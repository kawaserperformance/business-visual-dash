
import { BudgetRow, ResultMetrics, Scenario } from "../types";
import { jsPDF } from "jspdf";
import "jspdf-autotable";

declare module "jspdf" {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

// Add Arabic font to jsPDF
const addArabicFont = (doc: jsPDF) => {
  // This is a placeholder - in a real implementation, you would need to include the actual Arabic font
  // For example: doc.addFont('path/to/arabic-font.ttf', 'Arabic', 'normal');
  return doc;
};

export const exportToPDF = (
  scenario: Scenario,
  budgetRows: BudgetRow[],
  resultMetrics: ResultMetrics,
  insights: string[],
  language: "ar" | "en" = "ar"
) => {
  const isArabic = language === "ar";
  
  // Create a new PDF document
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  if (isArabic) {
    addArabicFont(doc);
    doc.setR2L(true); // Set right-to-left for Arabic
  }

  // Add title
  const title = isArabic ? "خطة توزيع ميزانية الإعلانات" : "Ad Budget Allocation Plan";
  doc.setFontSize(20);
  doc.text(title, isArabic ? 200 : 15, 20, { align: isArabic ? "right" : "left" });

  // Add scenario information
  doc.setFontSize(14);
  const scenarioName = isArabic ? `اسم الخطة: ${scenario.name}` : `Plan Name: ${scenario.name}`;
  const budgetText = isArabic ? `الميزانية الإجمالية: ${scenario.budget}` : `Total Budget: ${scenario.budget}`;
  doc.text(scenarioName, isArabic ? 180 : 15, 35, { align: isArabic ? "right" : "left" });
  doc.text(budgetText, isArabic ? 180 : 15, 45, { align: isArabic ? "right" : "left" });

  // Add budget allocation table
  const tableTitle = isArabic ? "توزيع الميزانية" : "Budget Allocation";
  doc.setFontSize(16);
  doc.text(tableTitle, isArabic ? 180 : 15, 60, { align: isArabic ? "right" : "left" });

  const headers = isArabic 
    ? [["الهدف", "الميزانية", "النسبة", "التكلفة لكل نتيجة", "النتائج", "CPM", "المشاهدات"]] 
    : [["Objective", "Budget", "Percentage", "Cost Per Result", "Results", "CPM", "Impressions"]];
  
  const data = budgetRows.map(row => [
    row.objective,
    row.budget.toString(),
    `${row.percentage}%`,
    row.costPerResult.toString(),
    row.results.toString(),
    row.cpm.toString(),
    row.impressions.toString(),
  ]);

  doc.autoTable({
    head: headers,
    body: data,
    startY: 65,
    theme: "grid",
    styles: { 
      halign: isArabic ? 'right' : 'left',
      font: isArabic ? 'Arabic' : 'helvetica',
      fontSize: 10 
    },
    headStyles: {
      fillColor: [90, 90, 210],
      textColor: 255,
      fontStyle: 'bold'
    }
  });

  // Add insights and recommendations
  const insightsTitle = isArabic ? "التوصيات والرؤى" : "Insights & Recommendations";
  const startY = (doc as any).lastAutoTable.finalY + 10;
  doc.setFontSize(16);
  doc.text(insightsTitle, isArabic ? 180 : 15, startY, { align: isArabic ? "right" : "left" });

  doc.setFontSize(10);
  let yPosition = startY + 10;
  insights.forEach((insight, index) => {
    doc.text(`${index + 1}. ${insight}`, isArabic ? 180 : 20, yPosition, { align: isArabic ? "right" : "left" });
    yPosition += 7;
  });

  // Add results metrics
  const resultsTitle = isArabic ? "النتائج المتوقعة" : "Expected Results";
  yPosition += 10;
  doc.setFontSize(16);
  doc.text(resultsTitle, isArabic ? 180 : 15, yPosition, { align: isArabic ? "right" : "left" });

  yPosition += 10;
  doc.setFontSize(10);
  const metrics = [
    { label: isArabic ? "المبيعات المتوقعة" : "Expected Sales", value: resultMetrics.expectedSales },
    { label: isArabic ? "الصفقات المفتوحة" : "Open Deals", value: resultMetrics.openDeals },
    { label: isArabic ? "العملاء المؤهلين للمبيعات" : "SQL", value: resultMetrics.sql },
    { label: isArabic ? "العملاء المؤهلين للتسويق" : "MQL", value: resultMetrics.mql },
    { label: isArabic ? "نسبة الإنفاق" : "Spending Percentage", value: `${resultMetrics.spendingPercentage}%` },
    { label: isArabic ? "قيمة التحويل" : "Conversion Value", value: resultMetrics.conversionValue },
  ];

  metrics.forEach((metric) => {
    doc.text(`${metric.label}: ${metric.value}`, isArabic ? 180 : 20, yPosition, { align: isArabic ? "right" : "left" });
    yPosition += 7;
  });

  // Add footer
  const footer = isArabic ? "© مدير الميزانية التسويقية - تم إنشاؤه في " : "© Marketing Budget Manager - Generated on ";
  const date = new Date().toLocaleDateString(isArabic ? "ar-SA" : "en-US");
  doc.setFontSize(8);
  doc.text(`${footer} ${date}`, isArabic ? 180 : 15, 285, { align: isArabic ? "right" : "left" });

  // Save the PDF
  const fileName = `${scenario.name.replace(/\s+/g, '_')}_budget_plan_${language}.pdf`;
  doc.save(fileName);
};
