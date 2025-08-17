require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Rotas
const clubsRoutes       = require('./src/routes/clubs');
const categoriesRoutes  = require('./src/routes/categories');
const teamsRoutes       = require('./src/routes/teams');
const athletesRoutes    = require('./src/routes/athletes');
const equipmentRoutes   = require('./src/routes/equipment');
const stadiumsRoutes    = require('./src/routes/stadiums');
const usersRoutes       = require('./src/routes/users');
const rolesRoutes       = require('./src/routes/roles');
const competitionsRoutes= require('./src/routes/competitions');
const matchesRoutes     = require('./src/routes/matches');
const matchEventsRoutes = require('./src/routes/match_events');

// Definindo endpoints
app.use('/api/clubs', clubsRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/teams', teamsRoutes);
app.use('/api/athletes', athletesRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/stadiums', stadiumsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/roles', rolesRoutes);
app.use('/api/competitions', competitionsRoutes);
app.use('/api/matches', matchesRoutes);
app.use('/api/match_events', matchEventsRoutes);

// Rota raiz
app.get('/', (req, res) => {
  res.send('SIGF-Huambo API funcionando ✅');
});

// Inicializando servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
