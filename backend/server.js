import app from './src/app.js';
import './src/config/database.js';

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend rodando em http://localhost:${PORT}`);
  console.log(`📊 Teste em http://localhost:${PORT}/api/analysis`);
});
