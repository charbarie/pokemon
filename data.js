
export async function getDataFromApi(
    url = "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0"
) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        return null;
    }
}
