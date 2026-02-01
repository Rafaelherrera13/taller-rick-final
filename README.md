# Taller: Consumo de API Rick & Morty

Este proyecto implementa una API intermedia que consume el servicio público de Rick and Morty para buscar personajes de forma simplificada.

## 📋 Descripción
El proyecto consulta la API externa, filtra la información y devuelve un JSON limpio con los datos más relevantes del personaje (Nombre, Estado, Especie, Imagen).

## 🛠 Instalación
Para probar este proyecto localmente:

1. Clonar el repositorio.
2. Ejecutar en la terminal: `npm install`
3. Iniciar el servidor: `node app.js`

## 🚀 Cómo usar

### Endpoint: Buscar Personaje
* **URL:** `/api/rick/buscar`
* **Método:** `GET`
* **Parámetro:** `nombre` (Obligatorio)

### Ejemplo de Petición
`http://localhost:3000/api/rick/buscar?nombre=rick`

### 📄 Ejemplo de Respuesta (JSON)
```json
{
  "ok": true,
  "total_resultados": 1,
  "resultados": [
    {
      "id": 1,
      "nombre": "Rick Sanchez",
      "estado": "Alive",
      "especie": "Human",
      "origen": "Earth (C-137)",
      "imagen": "[https://rickandmortyapi.com/api/character/avatar/1.jpeg](https://rickandmortyapi.com/api/character/avatar/1.jpeg)"
    }
  ]
}