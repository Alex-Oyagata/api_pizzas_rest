const { Router } = require('express');
const router = Router();

// Controladores
const {
  getPizzas,
  getPizzaById,
  createPizza,
  updatePizza,
  deletePizza
} = require('../controllers/pizzas.controller');

const {
  getIngredients,
  createIngredient,
  updateIngredient,
  deleteIngredient
} = require('../controllers/ingredients.controller');

// Ruta raíz
router.get('/', (req, res) => {
  res.send('🍕 Bienvenido a la API de Pizzas');
});

// 📦 Rutas para PIZZAS
router.get('/pizzas', getPizzas);           // Obtener todas
router.get('/pizzas/:id', getPizzaById);    // Obtener una por ID
router.post('/pizzas', createPizza);        // Crear
router.put('/pizzas/:id', updatePizza);     // Actualizar
//router.delete('/pizzas/:id', deletePizza);  // Eliminar

// 🧄 Rutas para INGREDIENTES
router.get('/ingredients', getIngredients);           // Obtener todos
router.post('/ingredients', createIngredient);        // Crear
router.put('/ingredients/:id', updateIngredient);     // Actualizar
//router.delete('/ingredients/:id', deleteIngredient);  // Eliminar

module.exports = router;
