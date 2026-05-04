const express = require('express');
const app = express();

const healthRoute = require('./routes/health');

app.use('/health', healthRoute);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

module.exports = app;