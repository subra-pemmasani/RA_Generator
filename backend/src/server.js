import express from 'express';
import cors from 'cors';
import dataRoutes from './routes/dataRoutes.js';
import raRoutes from './routes/raRoutes.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', dataRoutes);
app.use('/api/ra', raRoutes);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
