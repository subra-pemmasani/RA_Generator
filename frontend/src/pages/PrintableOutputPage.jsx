import PageTitle from '../components/PageTitle';

export default function PrintableOutputPage() {
  return (
    <section>
      <PageTitle title="Printable RA Output" subtitle="A4-ready layout for professional printing." />
      <div className="print-sheet">
        <header>
          <h3>Risk Assessment Report</h3>
          <p>Project: Demo Site</p>
          <p>Date: 2026-04-02</p>
        </header>

        <table>
          <thead>
            <tr><th>Hazard</th><th>Initial RPN</th><th>Additional Controls</th><th>Residual RPN</th></tr>
          </thead>
          <tbody>
            <tr><td>Fall from height</td><td>12</td><td>Install temporary guard rails</td><td>6</td></tr>
            <tr><td>Dropped objects</td><td>9</td><td>Use exclusion zone with spotter</td><td>4</td></tr>
          </tbody>
        </table>

        <footer>
          <p>Prepared by: _________________________</p>
          <p>Reviewed by: _________________________</p>
        </footer>
      </div>
    </section>
  );
}
