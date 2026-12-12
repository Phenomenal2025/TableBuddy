<script setup>
import {computed, ref, watch} from 'vue';
import {findGame, gameFor, listGames} from '../game.mjs';
import {useLocale} from '../composables/useLocale.mjs';

const props = defineProps({
  resumeTitle: String,
  count: Number,
  gameId: {type: String, default: 'no-thanks-base'},
});
const emit = defineEmits(['start', 'restore', 'select-game']);
const {language, t} = useLocale();
const catalog = computed(() => listGames(language.value));
const currentGame = computed(() => gameFor(language.value, props.gameId));
const playerOptions = computed(() => {
  const list = [];
  for (let n = currentGame.value.minPlayers; n <= currentGame.value.maxPlayers; n++) list.push(n);
  return list;
});
function initialPlayers(id) {
  const game = findGame(id);
  return playerOptions.value.includes(props.count) ? props.count : game?.defaultPlayers ?? 4;
}
const players = ref(initialPlayers(props.gameId));
const changing = ref(false);
const experience = ref('mixed');

watch(() => props.gameId, id => {
  players.value = initialPlayers(id);
});
</script>

<template>
  <section id="setup" class="panel">
    <div class="section-top">
      <span class="number">01</span>
      <span>{{ t('setupLabel') }}</span>
      <button id="switch-game" type="button" class="right back-pill" :aria-expanded="changing" aria-controls="game-grid" @click="changing = !changing">{{ t('changeGame') }} {{ changing ? '−' : '+' }}</button>
    </div>
    <div v-show="changing" id="game-grid" class="game-grid" role="group" :aria-label="t('gameShelfLabel')">
      <button
        v-for="item in catalog"
        :key="item.id"
        type="button"
        class="game-card"
        :class="{active: item.id === currentGame.id}"
        :data-game-id="item.id"
        :aria-pressed="item.id === currentGame.id"
        @click="emit('select-game', item.id); changing = false"
      >
        <strong>{{ item.title }}</strong>
        <span>{{ item.category }}</span>
      </button>
    </div>
    <div class="selected-game-hero">
      <h2 id="selected-game-title">{{ currentGame.title }}</h2>
      <p id="selected-game-edition" class="edition-badge">{{ currentGame.editionText || t('edition') }}</p>
      <p id="selected-game-summary" class="game-summary-box">{{ currentGame.summary }}</p>
    </div>
    <form id="start-form" @submit.prevent="emit('start', players, experience, currentGame.id)">
      <div class="field-grid">
        <label><span>{{ t('players') }}</span>
          <select id="players" v-model.number="players">
            <option v-for="n in playerOptions" :key="n" :value="n">{{ t('playerOption', {n}) }}</option>
          </select>
        </label>
        <label><span>{{ t('experience') }}</span>
          <select id="experience" v-model="experience">
            <option v-for="value in ['new', 'mixed', 'familiar']" :key="value" :value="value">{{ t(value) }}</option>
          </select>
        </label>
      </div>
      <button class="primary full" type="submit">{{ t('start') }}</button>
    </form>
    <button v-if="resumeTitle" id="restore" class="quiet full" @click="emit('restore')">{{ t('restore') }} · {{ resumeTitle }}</button>
    <p class="small">{{ t('localNote') }}</p>
  </section>
</template>
