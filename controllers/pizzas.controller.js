const { db } = require('../config/conection-db')

const getPizzas = async (req, res) => {
    const response = await db.any('SELECT * FROM pizzas ORDER BY piz_id DESC;')
    res.json(response)
}

const getPizzaById = async (req, res) => {
    const id = req.params.id
    const response = await db.any('SELECT * FROM pizzas WHERE piz_id = $1::int;', [id])
    if (response.length === 0) {
        return res.status(404).json({ message: 'Pizza not found' })
    } else {
        res.json(response)
    }
}

const createPizza = async (req, res) => {
    const { piz_nombre, piz_origen, piz_state } = req.query;

    // Validación simple
    if (!piz_nombre || !piz_origen || typeof piz_state === 'undefined') {
        return res.json({
            message: 'Faltan datos: asegúrate de enviar piz_nombre, piz_origen y piz_state.'
        });
    }

    try {
        const response = await db.any(
            `INSERT INTO pizzas(piz_nombre, piz_origen, piz_state) VALUES ($1, $2, $3) RETURNING *;`,
            [piz_nombre, piz_origen, piz_state === 'true']
        );

        res.json({
            message: 'Pizza creada exitosamente',
            body: {
                pizza: response[0]
            }
        });
    } catch (error) {
        res.json({
            message: 'Error al crear la pizza',
            error: error
        });
    }
};

const updatePizza = async (req, res) => {
    const id = req.params.id;
    const { piz_nombre, piz_origen, piz_state } = req.query;

    if (!piz_nombre || !piz_origen || typeof piz_state === 'undefined') {
        return res.json({
            message: 'Faltan datos: asegúrate de enviar piz_nombre, piz_origen y piz_state.'
        });
    }

    try {
        const response = await db.any(
            `UPDATE pizzas SET piz_nombre = $1, piz_origen = $2, piz_state = $3 WHERE piz_id = $4 RETURNING *;`,
            [piz_nombre, piz_origen, piz_state === 'true', id]
        );

        res.json({
            message: 'Pizza actualizada exitosamente',
            body: {
                pizza: response[0]
            }
        });
    } catch (error) {
        res.json({
            message: 'Error al modificar la pizza',
            error: error
        });
    }
};


module.exports = {
    getPizzas,
    getPizzaById,
    createPizza,
    updatePizza
}