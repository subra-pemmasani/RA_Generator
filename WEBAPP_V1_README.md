# Risk Assessment Generator (V1 Prototype)

This repository now includes a **React + Node/Express prototype** under:

- `frontend/` (React + Vite)
- `backend/` (Node.js + Express)

## Version 1 pages

1. Dashboard
2. Activity Library
3. Hazard Library
4. Activity-Hazard Mapping
5. RA Generator
6. Printable RA Output

## Local setup

### 1) Start backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:4000`.

### 2) Start frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Data

Sample local JSON data is stored in:

- `backend/src/data/sampleData.json`

## Workflow implemented

- Activity + sub-activity selectors
- Auto-load mapped hazards by selection
- Display description, consequences, existing controls
- Enter likelihood (1-5) and severity (1-5)
- Auto-calculate RPN
- Enter additional controls
- Enter residual likelihood/severity
- Auto-calculate residual RPN
- Printable A4 layout in the Printable RA Output page
