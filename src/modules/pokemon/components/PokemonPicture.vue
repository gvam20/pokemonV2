<template>
    <div class="p-5">
        <img v-if="status == 'playing'" class="w-100 h-auto brightness-0" :src="pokemonImg" alt="">
        <img v-else class="w-100 h-auto" :src="pokemonImg" alt="">
    </div>
</template>

<script lang="ts" setup>
import { computed, onMounted } from 'vue';
import type { GameStatus } from '../interfaces';

interface Props {
    pokemonId: number;
    status: GameStatus
}
//computed
/***************************/
const pokemonImg = computed(() => {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${props.pokemonId}.svg`
})
/***************************/
//props
/***************************/
const props = defineProps<Props>()
/***************************/
//mounted
/**********************************/
onMounted(() => {

    console.log(status)
})
/**********************************/

</script>

<style scoped>
img {
    user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -webkit-user-drag: none;
    -webkit-user-select: none;
}
</style>