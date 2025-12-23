const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors()); // Très important pour React Native !
app.use(express.json());

// Nos données (simulent une base de données)
const quizData = [
  { id: 1, question: "Quelle est la capitale de la France ?", reponse: "Paris" },
  { id: 2, question: "Quel langage utilise React Native ?", reponse: "JavaScript/TypeScript" },
  { id: 3, question: "Comment s'appelle ton hébergeur ?", reponse: "Render" },
  { id: 4, question: "2 + 2 font ?", reponse: "4" }
];

// Route principale (pour vérifier que le serveur marche)
app.get('/', (req, res) => {
  res.send("Serveur Node.js opérationnel ! Prêt pour les questions.");
});

// Route pour envoyer une question au hasard
app.get('/api/quiz', (req, res) => {
  const randomIndex = Math.floor(Math.random() * quizData.length);
  res.json(quizData[randomIndex]);
});

// Port dynamique pour Render ou 3000 en local
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Le serveur tourne sur http://localhost:${PORT}`);
});