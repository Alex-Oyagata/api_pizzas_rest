const { db } = require('../config/conection-db');

// GET: obtener todos los ingredientes
const getIngredients = async (req, res) => {
    try {
        const response = await db.any('SELECT * FROM "Ingredients" ORDER BY ing_id DESC;');
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener ingredientes',
            error
        });
    }
};

// POST: crear un ingrediente
const createIngredient = async (req, res) => {
    const { ing_nombre, inga_calories, ing_state } = req.query;

    if (!ing_nombre || !inga_calories || typeof ing_state === 'undefined') {
        return res.status(400).json({
            message: 'Faltan datos requeridos: ing_nombre, inga_calories, ing_state'
        });
    }

    try {
        const response = await db.one(
            `INSERT INTO "Ingredients" (ing_nombre, inga_calories, ing_state) 
             VALUES ($1, $2, $3) RETURNING *;`,
            [ing_nombre, inga_calories, ing_state === 'true']
        );
        res.json({
            message: 'Ingrediente creado correctamente',
            body: { ingredient: response }
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear ingrediente',
            error
        });
    }
};

// PUT: actualizar un ingrediente por ID
const updateIngredient = async (req, res) => {
    const { id } = req.params;
    const { ing_nombre, inga_calories, ing_state } = req.query;

    if (!ing_nombre || !inga_calories || typeof ing_state === 'undefined') {
        return res.status(400).json({
            message: 'Faltan datos requeridos para actualizar'
        });
    }

    try {
        const response = await db.one(
            `UPDATE "Ingredients" 
             SET ing_nombre = $1, inga_calories = $2, ing_state = $3 
             WHERE ing_id = $4 
             RETURNING *;`,
            [ing_nombre, inga_calories, ing_state === 'true', id]
        );
        res.json({
            message: 'Ingrediente actualizado correctamente',
            body: { ingredient: response }
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar ingrediente',
            error
        });
    }
};

// DELETE: eliminar un ingrediente por ID
const deleteIngredient = async (req, res) => {
    const { id } = req.params;

    try {
        await db.none('DELETE FROM "Ingredients" WHERE ing_id = $1;', [id]);
        res.json({
            message: `Ingrediente con ID ${id} eliminado correctamente`
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al eliminar ingrediente',
            error
        });
    }
};

module.exports = {
    getIngredients,
    createIngredient,
    updateIngredient,
    deleteIngredient
};
