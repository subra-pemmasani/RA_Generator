import ExcelJS from "exceljs";

export async function parseAssessmentWorkbook(buffer: ArrayBuffer) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(Buffer.from(buffer) as any);
  const ws = workbook.getWorksheet("Assessment");
  if (!ws) throw new Error("Assessment worksheet missing");

  const items: Array<Record<string, unknown>> = [];
  ws.eachRow((row, idx) => {
    if (idx <= 4) return;
    const [hazard, control, likelihood, severity, score, rating, notes] = row.values as any[];
    if (!hazard) return;
    items.push({ hazard, control, likelihood, severity, score, rating, notes });
  });

  return { items };
}
