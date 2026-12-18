import app from './app.js';
import { connectDatabase } from './config/db.js';

const PORT = Number(process.env.PORT || 5000);

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Scholar Motive API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  });
