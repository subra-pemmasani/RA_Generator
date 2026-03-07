import jsPDF from "jspdf";

export type PdfTemplate = {
  companyName: string;
  headingColor: string;
  includeLogo: boolean;
};

export function generateAssessmentPdf(assessment: any, template: PdfTemplate) {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.setTextColor(template.headingColor);
  doc.text(template.companyName, 20, 20);
  doc.setTextColor("#111111");
  doc.setFontSize(14);
  doc.text(`Risk Assessment: ${assessment.title}`, 20, 30);
  doc.setFontSize(11);
  doc.text(`Location: ${assessment.location}`, 20, 38);
  let y = 48;
  assessment.lineItems.forEach((item: any, index: number) => {
    doc.text(
      `${index + 1}. ${item.hazard?.name || item.hazardId} | Score ${item.score} (${item.rating})`,
      20,
      y
    );
    y += 8;
  });
  return doc.output("arraybuffer");
}
