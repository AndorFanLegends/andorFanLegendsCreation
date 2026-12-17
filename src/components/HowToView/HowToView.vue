<script setup>
import { ref, watch, defineProps, defineEmits } from 'vue';
import { marked } from 'marked';
import {markedAndor} from "andor-legendcard/markedAndor";

// UI
const props = defineProps({ dialog: Boolean });
const emit = defineEmits(['update:dialogHowTo']);
const dialog = ref(props.dialog);
watch(() => props.dialog, (newVal) => { dialog.value = newVal; });

function closeDialog() {
  dialog.value = false;
  emit('update:dialogHowTo', false);
}

// marked
marked.use({
  gfm: true,
  breaks: true,
  silent: true,
});
marked.use(markedAndor());
</script>

<template>
  <v-dialog v-model="dialog" fullscreen hide-overlay persistent>
    <v-card>
      <v-toolbar density="compact" :elevation="8">
        <v-toolbar-title>{{ $t('howto.title') }}</v-toolbar-title>
        <v-btn icon @click="closeDialog"> <v-icon>mdi-close</v-icon> </v-btn>
      </v-toolbar>
      <v-card-text>
        <v-row justify="center">
          <v-col cols="12" md="6">
            <v-alert class="warning"
                     v-html="$t('howto.warning')"
                     :title="$t('howto.betaTitle')"
                     type="warning">
            </v-alert>
            <v-spacer><br></v-spacer>
            <h2>{{ $t('howto.availableMarkdowns') }}</h2>
            <v-table>
              <thead>
              <tr>
                <th class="text-left font-weight-bold">{{ $t('howto.colUse') }}</th>
                <th class="text-left font-weight-bold">{{ $t('howto.colMarkdown') }}</th>
                <th class="text-left font-weight-bold">{{ $t('howto.colRendered') }}</th>
              </tr>
              </thead>
              <tbody>
              <tr>
                <td>{{ $t('howto.boldDesc') }}</td>
                <td>{{ $t('howto.boldExample') }}</td>
                <td v-html="marked($t('howto.boldExample'))"></td>
              </tr>
              <tr>
                <td>{{ $t('howto.italicDesc') }}</td>
                <td>{{ $t('howto.italicExample') }}</td>
                <td v-html="marked($t('howto.italicExample'))"></td>
              </tr>
              <tr>
                <td>{{ $t('howto.separatorDesc') }}</td>
                <td>***</td>
                <td v-html="marked('***')"></td>
              </tr>
              <tr>
                <td>{{ $t('howto.blockquoteDesc') }}</td>
                <td>></td>
                <td v-html="marked('>')"></td>
              </tr>
              <tr>
                <td>{{ $t('howto.dicesDesc') }}</td>
                <td>:D1: :D2: :D3: :D4: :D5: :D6:</td>
                <td v-html="marked(':D1: :D2: :D3: :D4: :D5: :D6:')"></td>
              </tr>
              <tr>
                <td>{{ $t('howto.blackDicesDesc') }}</td>
                <td>:DN6: :DN8: :DN10: :DN12:</td>
                <td v-html="marked(':DN6: :DN8: :DN10: :DN12:')"></td>
              </tr>
              <tr>
                <td>{{ $t('howto.playersDesc') }}</td>
                <td>:2P: / :3P: / :4P: </td>
                <td v-html="marked(':2P: / :3P: / :4P:')"></td>
              </tr>
              </tbody>
            </v-table>
            <v-spacer><br></v-spacer>
            <h2>{{ $t('howto.compositeExamples') }}</h2>
            <h3>{{ $t('howto.diceChoices') }}</h3>
            <br>
            <div style="white-space: pre-line;">{{ $t('howto.diceChoiceExample') }}</div>
            <br>
            <div v-html="marked($t('howto.diceChoiceExample'))"></div>
            <v-spacer><br></v-spacer>
            <h3>{{ $t('howto.missions') }}</h3>

            ***<br>
            ** {{ $t('howto.missionHeading') }}**<br>
            {{ $t('howto.missionText') }}<br>
            ***<br>
            <br>
            <div v-html="marked('***\n**' + $t('howto.missionHeading') + '**\n' + $t('howto.missionText') + '\n***')"></div>
            <v-spacer><br></v-spacer>
            <h2>{{ $t('howto.submitLegendTitle') }} (<a href="https://andorfanlegends.web.app/">{{ $t('howto.linkWord') }}</a>)</h2>
            {{ $t('howto.submitLegendIntro') }}<br>
            <p>
              <b>{{ $t('howto.newLegendText') }}</b> <a href="https://github.com/dchansel/andorFanLegends">dchansel/andorFanLegends</a> [New Legend] Your Legend Title<br>
              {{ $t('howto.linkLabel') }} <a href="https://github.com/dchansel/andorFanLegends/issues/new?title=[New Legend]">New Legend</a><br>
              <span v-html="$t('howto.rememberLanguage')"></span><br>
              {{ $t('howto.attachJson') }}
            </p>
            <v-spacer><br></v-spacer>
            <p>
              <b>{{ $t('howto.updateLegendText') }}</b> <a href="https://github.com/dchansel/andorFanLegends">dchansel/andorFanLegends</a> [Update Legend] Your Legend Title<br>
              {{ $t('howto.linkLabel') }} <a href="https://github.com/dchansel/andorFanLegends/issues/new?title=[Update Legend]">Update Legend</a><br>
              <span v-html="$t('howto.rememberLanguage')"></span><br>
              {{ $t('howto.attachJson') }}
            </p>
            <v-spacer><br></v-spacer>
            <h2>{{ $t('howto.bugsTitle') }}</h2>
            {{ $t('howto.bugsText') }} <a href="https://github.com/AndorFanLegends/andorFanLegendsCreation/issues">Github andorFanLegendsCreation issues </a>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<style>
hr {
  overflow: visible;
  padding: 0;
  border: none;
  border-top: 1px solid #333;
  border-bottom: 1px solid #333;
  padding-top: 1px;
}
.marked-andor-img {
  height: 18px;
  vertical-align: sub;
}
blockquote {
  border-radius : 5px;
  border: 1px solid #000000;
  margin: 5px 0 0;
  background: rgb(252,224,135);
  background: linear-gradient(180deg, rgba(252,224,135,1) 0%, rgba(253,247,214,1) 100%);
  padding: 5px;
}

.warning {
  display: block;
}
</style>