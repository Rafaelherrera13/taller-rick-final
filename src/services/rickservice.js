const axios = require('axios');

const searchCharacters = async (queryName) => {
    try {
        const url = `https://rickandmortyapi.com/api/character/?name=${queryName}`;
        const response = await axios.get(url);
        return response.data.results;
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return null;
        }
        throw error;
    }
};

module.exports = { searchCharacters };