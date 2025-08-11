
import { getDataFromApi } from './data.js';
let infoGuardada = null
async function mostrarPokemons() {
    console.log('Fetching Pokémon data...');
    const data = await getDataFromApi()

    if (data) {
        infoGuardada = data;
        console.log(`Total Pokémon: ${data.results.length}`);
        console.log("Primeros 10 Pokémon:");
        data.results.slice(0, 10).forEach((pokemon, index) => {
            console.log(`${index + 1}. ${pokemon.name}`);
        });
    } else {
        console.log('No se pudo obtener la data.');
    }
    return infoGuardada;
}
await mostrarPokemons();
console.log('-------------------------------------------------------------:');
console.log('-------------------------------------------------------------:');
console.log(infoGuardada);



console.log()