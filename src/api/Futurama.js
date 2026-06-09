const URL_BASE = 'https://futuramaapi.com/api/characters'

export async function getCharacters() {
    const url = URL_BASE  // nao acha que ta redundante?
    const response = await fetch(url)
    if (!response.ok) {
        throw new Error ('Deu ruim')
    }
    const data = await response.json()
    return data.items
}
