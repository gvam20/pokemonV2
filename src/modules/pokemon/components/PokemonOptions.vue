<template>
    <section class="mt-5">
        <ul class="">
            <li v-for="item in options" :key="item.id" @click="$emit('selectedOption', item.id)">{{ item.name }}</li>
        </ul>
    </section>
</template>
<script lang="ts" setup>
import type { Pokemon } from '../interfaces'
//props
/***************/
interface Props {
    options: Pokemon[];
}
const props = defineProps<Props>()
/***************/
//eventos
/***************/
defineEmits<{
    selectedOption: [id: number]
}>()
/***************/
//methods
/***************/
//basicamente los composables son donde colocamos todas las funciones de nuestra app 
//los componentes solo se encargan de leer variables por eso no vemos funciones 
/***************/

</script>


<style scoped>
@reference "../../../assets/style.css";

li {
    @apply bg-white shadow-md rounded-lg p-3 m-2 cursor-pointer w-40 text-center transition-all hover:bg-cyan-800;
}
</style>
