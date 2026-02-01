const rickService = require('../services/rickService');

const getCharacters = async (req, res) => {
    try {
        const { nombre } = req.query;

        if (!nombre) {
            return res.status(400).json({
                ok: false,
                mensaje: "El parámetro 'nombre' es obligatorio (ej: ?nombre=rick)"
            });
        }

        const data = await rickService.searchCharacters(nombre);

        if (!data) {
            return res.status(404).json({
                ok: false,
                mensaje: `No se encontraron personajes con el nombre: ${nombre}`
            });
        }

        const respuestaEstructurada = data.map(personaje => ({
            id: personaje.id,
            nombre: personaje.name,
            estado: personaje.status,
            especie: personaje.species,
            origen: personaje.origin.name,
            imagen: personaje.image
        }));

        res.status(200).json({
            ok: true,
            total_resultados: respuestaEstructurada.length,
            resultados: respuestaEstructurada
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            mensaje: "Error interno al consultar la API externa"
        });
    }
};

module.exports = { getCharacters };