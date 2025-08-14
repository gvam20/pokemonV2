import { computed, onMounted, ref } from 'vue'
import { GameStatus, type PokemonListResponse, type Pokemon } from '../interfaces'
import { pokemonApi } from '../api/pokemonApi'

export const usePokemonGame = () => {
  //data
  /**********************************/
  const gameStatus = ref<GameStatus>(GameStatus.Playing)
  //basicamente creamos un enum de los tiopos de estado posible esto para evitar colocar en crudo los string y asi es mas manejable
  //ademas creamos el index.ts dentro de interface para facilitar la exportacion de los ficheros
  const pokemons = ref<Pokemon[]>([])
  const pokemonsOptions = ref<Pokemon[]>([])
  /**********************************/
  //computed
  /**********************************/
  const isLoading = computed(() => pokemons.value.length === 0)
  const optionWin = computed(() => {
    const index = Math.floor(Math.random() * pokemonsOptions.value.length)
    console.log('win', pokemonsOptions.value[index])
    return pokemonsOptions.value[index]
  })
  /**********************************/

  //methods
  /**********************************/
  const getPokemons = async (): Promise<Pokemon[]> => {
    const response = await pokemonApi.get<PokemonListResponse>('/?limit=350')

    const pokemonsArray = response.data.results.map((pokemon) => {
      const url = pokemon.url.split('/')
      const id = url.at(-2) ?? 0
      return {
        name: pokemon.name,
        id: +id,
      }
    })
    return pokemonsArray.sort(() => Math.random() - 0.5)
  }
  const getNextPokemons = (howMany: number = 8) => {
    gameStatus.value = GameStatus.Playing
    pokemonsOptions.value = pokemons.value.slice(0, howMany)
    pokemons.value = pokemons.value.slice(howMany)
  }
  const checkAnswer = (id: number) => {
    console.log('este escojai', id)
    const won = optionWin.value.id === id
    if (won) {
      gameStatus.value = GameStatus.Won
      return
    }
    gameStatus.value = GameStatus.Lost
  }
  //esta funcion esta declarada a moda antiga pero sigue funcionando
  function restartGame() {
    getNextPokemons()
  }
  //esta funcion arriba esta declarada a moda antiga pero sigue funcionando
  /**********************************/
  //mounted
  /**********************************/
  onMounted(async () => {
    pokemons.value = await getPokemons()
    getNextPokemons()
  })
  /**********************************/

  return {
    gameStatus,
    isLoading,
    pokemonsOptions,
    optionWin,
    getNextPokemons,
    checkAnswer,
    restartGame,
  }
}
