<template>
    <section v-if="isLoading || optionWin?.id == null"
        class="flex flex-col justify-center items-center w-screen h-screen">
        <h1 class="text-3xl">Espere por favor</h1>
        <h2 class="animate-pulse">Cargando Pokemons</h2>
    </section>

    <section class="flex flex-col justify-center items-center w-screen h-screen">
        <h1>Quien es este pokemon ?</h1>
        {{ gameStatus }}
        <!--pokemon picture-->
        <PokemonPicture v-if="optionWin" :pokemonId="optionWin.id" :status="gameStatus" />
        <!--pokemon options-->
        <PokemonOptions :options="pokemonsOptions" @selectedOption="checkAnswer" />

        <button class="border-colo bg-white shadow-md rounded-lg p-3 m-2 cursor-pointer 
        w-40 text-center transition-all hover:bg-blue-700" @click="restartGame">restart game</button>
    </section>
</template>

<script setup lang="ts">
import PokemonOptions from '../components/PokemonOptions.vue';
import PokemonPicture from '../components/PokemonPicture.vue';
import { usePokemonGame } from '../composables/usePokemonGame';

const { gameStatus, isLoading, optionWin, pokemonsOptions, checkAnswer, restartGame } = usePokemonGame();
</script>
