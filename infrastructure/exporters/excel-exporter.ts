import ExcelJS from "exceljs";

export async function exportAssessmentWorkbook(assessment: any) {
  const workbook = new ExcelJS.Workbook();
  const ws = workbook.addWorksheet("Assessment");

  ws.addRow(["Title", assessment.title]);
  ws.addRow(["Location", assessment.location]);
  ws.addRow([]);
  ws.addRow(["Hazard", "Control", "Likelihood", "Severity", "Score", "Rating", "Notes"]);

  for (const item of assessment.lineItems) {
    ws.addRow([
      item.hazard?.name ?? item.hazardId,
      item.control?.name ?? item.controlId,
      item.likelihood,
      item.severity,
      item.score,
      item.rating,
      item.notes
    ]);
  }

  return workbook.xlsx.writeBuffer();
}
