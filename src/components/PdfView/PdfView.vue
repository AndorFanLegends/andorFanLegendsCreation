<script setup>
import { ref, watch, defineProps, defineEmits, computed } from 'vue';
import CardPreview from "andor-legendcard/index.vue";
import CardPreviewRecto from "andor-legendcard/cardPreviewRecto.vue";
import CardPreviewVerso from "andor-legendcard/cardPreviewVerso.vue";
import {useLegendStore} from "./../../stores/legend";
import html2pdf from 'html2pdf.js';

const props = defineProps({ dialog: Boolean });
const emit = defineEmits(['update:dialogPdfPreview']);
const dialog = ref(props.dialog);
watch(() => props.dialog, (newVal) => { dialog.value = newVal; });

const printFormat = ref('bothSide');
const printMode = ref('color');

const legend = useLegendStore().getLegend;

function closeDialog() {
  dialog.value = false;
  emit('update:dialogPdfPreview', false);
}

const exportToPDF = () => {
  let content = null;
  if (printFormat.value === 'bothSide') {
    content = document.getElementById('pdfContentBothSide');
  } else {
    content = document.getElementById('pdfContentSingleSide');
  }
  const options = {
    margin: [5,5,5,5],
    filename: 'modale-contenu.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 1,
      scrollY: 0
    },
    jsPDF: {
      unit: 'mm', format: 'a4', orientation: 'portrait'
    },
    pagebreak: {
      mode: ["specify"],
      after: ['.after'],
    },
    scrollY: 0
  };
  html2pdf().from(content).set(options).save();
};

const chunkArray = (array, chunkSize) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
};

const completeChunks = (chunks, chunkSize) => {
  let completeChunks = chunks.map(chunk => {
    while (chunk.length < chunkSize) {
      chunk.push({ recto: '', verso: '' });
    }
    return chunk;
  });
  return completeChunks;
};

const paginatedItems = computed(() => completeChunks(chunkArray(legend.cards, 4), 4));

const reorganizeItems = (page) => {
  if (page.length === 4) {
    return [page[1], page[0], page[3], page[2]];
  }
  return page;
};
</script>

<template>
  <v-dialog v-model="dialog" fullscreen hide-overlay persistent>
    <v-card>
      <v-toolbar density="compact" :elevation="8">
        <v-toolbar-title>{{ $t("pdfPreview.title") }}</v-toolbar-title>
        <v-radio-group v-model="printFormat" inline class="d-flex align-center">
          <v-radio :label="$t('foldingCard')" value="bothSide" ></v-radio>
          <v-radio :label="$t('duplexPrinting')" value="singleSide" ></v-radio>
        </v-radio-group>
        <v-radio-group v-model="printMode" inline class="d-flex align-center">
          <v-radio :label="$t('classicColor')" value="color" ></v-radio>
          <v-radio :label="$t('blackWhite')" value="blackWhite" disabled="disabled"></v-radio>
        </v-radio-group>
        <v-btn class="green lighten-1" variant="tonal" @click="exportToPDF">{{ $t("pdfPreview.exportButton") }}</v-btn>
        <v-btn icon @click="closeDialog"> <v-icon>mdi-close</v-icon> </v-btn>
      </v-toolbar>
      <v-card-text>
        <v-container v-if="printFormat === 'bothSide'" id="pdfContentBothSide">
          <div v-for="(card, index) in legend.cards" :key="card.id" class="cards2print">
            <CardPreview :card-data="card" :name="legend.name" :series="legend.series" :number="legend.number" :type="legend.type" :class="{pageBreak: (index % 2 === 0)}" :theme="legend.theme" style="margin: 0 auto;" />
            <v-spacer></v-spacer>
          </div>
        </v-container>
        <v-container v-if="printFormat === 'singleSide'" id="pdfContentSingleSide">
          <div v-for="(page, pageIndex) in paginatedItems" :key="pageIndex">
            <v-row class="d-flex justify-center page after">
              <v-col cols="6" v-for="(card, itemIndex) in page" :key="itemIndex" :class="{'d-flex justify-center': itemIndex % 2 === 0, 'empty': !card.type}">
                <CardPreviewRecto :card-data="card" :name="legend.name" :series="legend.series" :number="legend.number" :type="legend.type" :class="{pageBreak: (index % 2 === 0)} " :theme="legend.theme" style="margin: 0 auto;" />
              </v-col>
            </v-row>
            <v-row class="d-flex justify-center page after">
              <v-col cols="6" v-for="(card, itemIndex) in reorganizeItems(page)" :key="itemIndex" :class="{'d-flex justify-center': itemIndex % 2 === 0, 'empty': !card.type}">
                <CardPreviewVerso :card-data="card" :name="legend.name" :series="legend.series" :number="legend.number" :type="legend.type" :class="{pageBreak: (index % 2 === 0)}"  style="margin: 0 auto;" />
              </v-col>
            </v-row>
          </div>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.pageBreak {
  page-break-before: always;
}
.cards2print{
  margin-top:20px;
  padding-top:10px;
}
.left{
  background-size:contain !important;
}
.card{
  width:162mm !important;
  height:120mm !important;
  background: none;
}
#pdfContentSingleSide .card {
  float: left;
  width:307px !important;
}
#pdfContentSingleSide .v-row:first-of-type {
  margin-top:50px;
}
.empty {
  visibility: hidden;
}
</style>