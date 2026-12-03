import { app } from './app.js';

// Хмарні платформи (зокрема Render) передають порт у змінній PORT; локально — 3000
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Calculator is running on http://localhost:${port}`);
});
