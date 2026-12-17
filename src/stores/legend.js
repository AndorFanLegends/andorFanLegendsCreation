import { defineStore } from 'pinia';
import { nanoid } from 'nanoid';
import { sorter, sorterInstruction } from '../functions/sortFunctions';
import { blankLegend, getSampleLegend, newCardTemplate } from '../functions/legendData';
import { slugify } from "../functions/slugify";
import { useSettingsStore } from './settings';

export const useLegendStore = defineStore('legend', {
    state: () => ({
        ...blankLegend
    }),
    getters: {
        getLegend(state) {
            return state;
        },
        getActiveCard() {
            return this.newCardOpenIndex;
        }
    },
    actions: {
        blankLegend() {
            this.$state = {
                ...blankLegend,
                cards: []
            };
        },
        sampleLegend() {
            const settingsStore = useSettingsStore();
            const localizedSample = getSampleLegend(settingsStore.activeLanguage);
            Object.assign(this, localizedSample);
            this.cards = localizedSample.cards;
        },
        activeCard(id) {
            this.newCardOpenIndex = id;
        },
        deleteCard(id) {
            const item = this.cards.find(i => i.id === id);
            if (item) {
                this.cards = this.cards.filter(card => card.id !== id);
            }
        },
        addNewCard() {
            const newId = nanoid();
            const newCard = { ...newCardTemplate, id: newId };
            this.cards.push(newCard);
            return newId;
        },
        sortCards() {
            this.cards = [...this.cards].sort(sorter).sort(sorterInstruction);
        },
        updateCardName(id, newName) {
            const card = this.cards.find(card => card.id === id);
            if (card) {
                card.name = newName;
                let slug = slugify(newName);
                while (this.cards.filter(i => i.slug === slug && i.id !== this.newCardOpenIndex).length !== 0) {
                    slug += 1;
                }
                card.slug = slug;
                this.sortCards();
            }
        }
    }
});