<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { formatGroupedCardNames } from '../../functions/startCardInfo';

const props = defineProps({
  cards: {
    type: Array,
    default: () => []
  },
  bottom: {
    type: String,
    default: '75px'
  },
  width: {
    type: String,
    default: '260px'
  },
  left: {
    type: String,
    default: '50%'
  },
  translateX: {
    type: String,
    default: '-50%'
  }
});

const { t } = useI18n();

const infoText = computed(() => {
  const cardList = props.cards || [];
  const total = cardList.length;
  const cardsSummary = formatGroupedCardNames(cardList);

  return t(
      'startCardSummary',
      {
        count: total,
        cards: cardsSummary
      },
      total
  );
});

const boxStyle = computed(() => ({
  bottom: props.bottom,
  width: props.width,
  left: props.left,
  transform: `translate(${props.translateX}, 50%)`
}));
</script>

<template>
  <div class="start-card-infoblock" :style="boxStyle">
    {{ infoText }}
  </div>
</template>

<style scoped>
.start-card-infoblock {
  position: absolute;
  z-index: 2;
  border-radius: 5px;
  border: 1px solid #000000;
  margin: 5px 0 0;
  background: rgb(252, 224, 135);
  background: linear-gradient(180deg, rgba(252, 224, 135, 1) 0%, rgba(253, 247, 214, 1) 100%);
  padding: 5px;
  color: #000000;
  font-size: 0.78rem;
  line-height: 1.25;
  text-align: center;
  white-space: pre-line;
  pointer-events: none;
}
</style>