<script setup>
import {computed} from 'vue';
import {listGames} from '../game.mjs';
import {useLocale} from '../composables/useLocale.mjs';

const props = defineProps({
  resumeTitle: String,
  count: Number,
  selectedGameId: {type: String, default: 'no-thanks-base'},
});
const emit = defineEmits(['choose', 'restore', 'update:count']);
const {language, t} = useLocale();
const catalog = computed(() => listGames(language.value));
const counts = computed(() => {
  const values = new Set();
  for (const game of catalog.value) {
    for (let n = game.minPlayers; n <= game.maxPlayers; n++) values.add(n);
  }
  return [...values].sort((a, b) => a - b);
});
const matches = computed(() => catalog.value.filter(game =>
  !props.count || (props.count >= game.minPlayers && props.count <= game.maxPlayers)));
</script>

<template>
  <div id="tier1-lobby" class="tier1-lobby">
    <section class="mimo-hero">
      <h1 class="hero-display">
        <span>{{ t('hero1') }}</span><br>
        <span class="hero-aqua-accent">{{ t('hero2') }}</span>
      </h1>
      <p class="hero-subtitle">{{ t('intro') }}</p>
    </section>

    <div v-if="resumeTitle" id="lobby-restore-banner" class="restore-banner">
      <div class="restore-banner-text">
        <span class="number">↺</span>
        <span>{{ resumeTitle }}</span>
      </div>
      <button id="restore" type="button" class="primary compact" @click="emit('restore')">
        {{ t('restore') }}
      </button>
    </div>

    <section class="lobby-showcase" aria-labelledby="lobby-heading">
      <div class="lobby-section-head">
        <div class="section-top">
          <span class="number">{{ t('lobbySectionNo') }}</span>
          <h2 id="lobby-heading" class="lobby-heading">{{ t('lobbySectionTitle') }}</h2>
        </div>
        <select id="group-size" :aria-label="t('players')" :value="count" @change="emit('update:count', Number($event.target.value))">
          <option value="0">{{ t('allCounts') }}</option>
          <option v-for="n in counts" :key="n" :value="n">{{ t('playerOption', {n}) }}</option>
        </select>
      </div>

      <div id="lobby-game-grid" class="lobby-cards-grid">
        <button
          v-for="item in matches"
          :key="item.id"
          type="button"
          class="lobby-game-card"
          :class="{selected: item.id === selectedGameId}"
          :data-lobby-game="item.id"
          @click="emit('choose', item.id)"
        >
          <div class="lobby-card-top">
            <span class="lobby-icon-box" :data-icon="item.icon" aria-hidden="true">
              <svg v-if="item.icon === 'chips'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.2" stroke-dasharray="2.4 2" />
              </svg>
              <svg v-else-if="item.icon === 'uno'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="5" y="3.5" width="11" height="16" rx="2.5" /><path d="M16 6.5h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9" />
              </svg>
              <svg v-else-if="item.icon === 'crown'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M3.5 18.5h17l-1.6-10-4.9 4-2-6-2 6-4.9-4-1.6 10Z" />
              </svg>
              <svg v-else-if="item.icon === 'duck'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M8.5 9.5a3.5 3.5 0 1 1 6.7 1.4c2.4.5 4.3 2.3 4.3 4.6 0 2.6-2.5 4.5-6.5 4.5H8.5C5.5 20 4 18.2 4 15.8c0-2 1.4-3.6 3.5-4.1" /><path d="M6.5 8.8 4 9.5l2.2 1.4" />
              </svg>
              <svg v-else-if="item.icon === 'triskelion'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="12" r="2.3" /><path d="M12 9.7V4.5a3.5 3.5 0 0 1 3.2 2M14 13.2l4.5 2.6a3.5 3.5 0 0 1-3.3 1.7M10 13.2l-4.5 2.6a3.5 3.5 0 0 1 0-3.6" />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.5 15.5 4.5 4.5" />
              </svg>
            </span>
            <span class="lobby-category-pill">{{ item.category }}</span>
          </div>
          <h3 class="lobby-card-title">{{ item.title }}</h3>
          <p class="lobby-card-summary">{{ item.summary }}</p>
          <div class="lobby-card-footer">
            <span class="lobby-edition-hint">{{ item.editionText }}</span>
            <span class="lobby-card-cta">{{ t('lobbyEnterGame') }}</span>
          </div>
        </button>
      </div>
    </section>
  </div>
</template>
