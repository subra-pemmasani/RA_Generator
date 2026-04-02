import { NavLink, Route, Routes } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import ActivityLibraryPage from './pages/ActivityLibraryPage';
import HazardLibraryPage from './pages/HazardLibraryPage';
import ActivityHazardMappingPage from './pages/ActivityHazardMappingPage';
import RAGeneratorPage from './pages/RAGeneratorPage';
import PrintableOutputPage from './pages/PrintableOutputPage';

const links = [
  ['/', 'Dashboard'],
  ['/activity-library', 'Activity Library'],
  ['/hazard-library', 'Hazard Library'],
  ['/activity-hazard-mapping', 'Activity-Hazard Mapping'],
  ['/ra-generator', 'RA Generator'],
  ['/printable-output', 'Printable RA Output']
];

export default function App() {
  return (
    <div className="app-shell">
      <header className="header">
        <h1>Risk Assessment Generator</h1>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'link active' : 'link')} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page-container">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/activity-library" element={<ActivityLibraryPage />} />
          <Route path="/hazard-library" element={<HazardLibraryPage />} />
          <Route path="/activity-hazard-mapping" element={<ActivityHazardMappingPage />} />
          <Route path="/ra-generator" element={<RAGeneratorPage />} />
          <Route path="/printable-output" element={<PrintableOutputPage />} />
        </Routes>
      </main>
    </div>
  );
}
