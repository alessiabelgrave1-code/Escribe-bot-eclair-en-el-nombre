<meta name='viewport' content='width=device-width, initial-scale=1'/><script>const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/enviar-sms', (req, res) => {
  const { telefono, mensaje } = req.body;
  res.json({ ok: true, recibido: { telefono, mensaje } });
});

app.listen(3000, () => {
  console.log('Servidor activo en puerto 3000');
});
</script>