// src/functions/legendData.js
export const blankLegend = {
    name: '',
    slug: null,
    author: "",
    abstract: "",
    year: "",
    players: "",
    difficulty: [],
    officialBonus: false,
    board: [],
    boxExt: [],
    additionaldownload: null,
    download: null,
    type: 'single',
    series: null,
    number: null,
    theme: 'classicalTheme',
    newCardOpenIndex: 1,
    showPdf: false,
    cards: []
};

export const newCardTemplate = {
    name: '',
    slug: '',
    subname: '',
    type: 'letter',
    text: '',
    id: ''
};

const sampleLegendsByLocale = {
    fr: {
        name: 'Légende Exemple',
        slug: null,
        author: "John Doe",
        abstract: "Description de la légende exemple",
        year: "2013",
        players: "2-4",
        difficulty: [],
        officialBonus: false,
        board: [],
        boxExt: [],
        additionaldownload: null,
        download: null,
        type: 'single',
        series: null,
        number: null,
        theme: 'classicalTheme',
        newCardOpenIndex: 1,
        showPdf: false,
        cards: [
            {
                type: 'letter',
                name: 'A',
                slug: 'a',
                text: "Suivez d'abord les consignes de la carte **Installation**.\n\nMettez ensuite le matériel suivant à côté du plateau :\n* Disposez la sorcière, les 15 jetons de créatures, l'objet Don et 3 dés noirs.\n* Placez des **étoiles sur D, H et N** de la barre de légende.\n\n*En Andor se déroulait une histoire qui commençait ainsi :...*\n\nPlacez tous les Héros sur la case **57.**\n\n***\n**Objectif :**\nLes Héros doivent défendre le Château et empêcher **les ténèbres** de dévorer tous les paysans avant que le narrateur n'atteigne la lettre Case **H**.\n***",
                id: 1
            },
            {
                type: 'custom',
                name: 'Dans les ténèbres',
                slug: 'dans-les-tenebres',
                subname: 'Cette carte est révélée dès que les ténèbres atteignent le Château',
                text: "*Après la victoire sur le dragon Tarok, Varkur a réussi à s'emparer d'un œuf de dragon. Andor ne survivrait pas à un second dragon, mais heureusement les Héros ont pu dérober l'œuf. Pourtant, la véritable mission commence seulement : pour détruire l'œuf de dragon, les Héros doivent rassembler d'anciennes connaissances sur les dragons tout en aidant les habitants d'Andor à se remettre de l'attaque de Tarok.*\n\n***\n**Objectif de la légende :**\nToutes les cases autour du Château (regardez sur le plateau pour les trouver) doivent être libérées des ténèbres.\n***\n**Important :** Pour chaque case où un Héros combat les ténèbres, il doit dépenser des points de volonté :\n\n:2P: : **2 points de volonté par case**\n\n:3P: : **3 points de volonté par case**\n\n:4P: : **4 points de volonté par case**\n",
                id: 2
            },
            {
                type: 'end',
                name: 'N',
                slug: 'N',
                success: "La légende **se termine bien** si…\n … le Château a été défendu avec succès et que…\n … le roi est dans le Château.\n\n*C'est grâce à l'escorte du roi que celui-ci a pu revenir dans son Château. La pluie a enfin cessé et un arc-en-ciel s'est déployé au-dessus de la cour.*",
                failure: "La légende **se termine mal** si…\n … le Château n'a pas été correctement défendu ou que…\n … le roi n'est pas dans le Château.\n\nSi vous souhaitez rendre la difficulté de la légende un peu plus clémente, jouez simplement mieux.",
                id: 3
            },
            {
                type: 'put',
                name: 'Le commerce',
                slug: 'le-commerce',
                text: "*Comme si souvent, Garzwog proposa un marché aux Héros.*\nChaque Héros peut désormais, une seule fois, obtenir **2 points de force** en échange de **6 pièces d'or**.\n",
                id: 4
            }
        ]
    },
    en: {
        name: 'Sample Legend',
        slug: null,
        author: "John Doe",
        abstract: "Summary of the sample legend",
        year: "2013",
        players: "2-4",
        difficulty: [],
        officialBonus: false,
        board: [],
        boxExt: [],
        additionaldownload: null,
        download: null,
        type: 'single',
        series: null,
        number: null,
        theme: 'classicalTheme',
        newCardOpenIndex: 1,
        showPdf: false,
        cards: [
            {
                type: 'letter',
                name: 'A',
                slug: 'a',
                text: "First follow the instructions on the **checklist**.\n\nThen place the following material next to the board:\n* Place the witch, the 15 creature tokens, the Gift item, and 3 black dice.\n* Place **stars on D, H, and N** on the legend track.\n\n*In Andor unfolded a tale that went like this:...*\n\nPlace all Heroes on space **57.**\n\n***\n**Quest:**\nThe Heroes must defend the Castle and prevent **the darkness** from devouring all farmers before the narrator reaches the letter **Space H**.\n***",
                id: 1
            },
            {
                type: 'custom',
                name: 'In the Darkness',
                slug: 'in-the-darkness',
                subname: 'This card is revealed as soon as the darkness enters the Castle',
                text: "*After defeating the dragon Tarok, Varkur managed to claim a dragon egg. Andor would not survive a second dragon, yet fortunately the Heroes were able to steal the dragon egg. Still, the real quest is only beginning: to destroy the dragon egg, the Heroes must gather ancient knowledge about dragons while helping Andor's inhabitants recover from Tarok's attack.*\n\n***\n**Legend Goal:**\nAll spaces around the Castle (look around the set to find them) must be cleared of darkness.\n***\n**Important:** For each space where a hero fights the darkness, the hero must spend willpower points:\nwith **2** players **2 willpower points per space**\nwith **3** players **3 willpower points per space**\nwith **4** players **4 willpower points per space**\n",
                id: 2
            },
            {
                type: 'end',
                name: 'N',
                slug: 'N',
                success: "The legend ends with a **good ending** if ...\n... the king is in the Castle and ...\n... the Castle was successfully defended.\n\n*It was thanks to the king's escort that he returned to his Castle once more. The rain finally stopped and a rainbow stretched across the courtyard.*",
                failure: "The legend ends with a **bad ending** if ...\n... the king is **not** in the Castle ...\n... the Castle was **not** successfully defended.\n\nIf you want to make the legend's difficulty a bit easier, just play better.",
                id: 3
            },
            {
                type: 'put',
                name: 'The Trade',
                slug: 'the-trade',
                text: "*As so often happened, Garzwog offered the Heroes a trade.*\nEach hero may now, once, gain **2 strength points** in exchange for **6 gold**.\n",
                id: 4
            }
        ]
    },
    de: {
        name: 'Beispiel Legende',
        slug: null,
        author: "John Doe",
        abstract: "Beschreibung der Beispiel-Legende",
        year: "2013",
        players: "2-4",
        difficulty: [],
        officialBonus: false,
        board: [],
        boxExt: [],
        additionaldownload: null,
        download: null,
        type: 'single',
        series: null,
        number: null,
        theme: 'classicalTheme',
        newCardOpenIndex: 1,
        showPdf: false,
        cards: [
            {
                type: 'letter',
                name: 'A',
                slug: 'a',
                text: 'Führt zuerst die Anweisungen auf der **Checkliste** aus.\n\nAnschließend legt ihr zusätzlich folgenden Material neben dem Spielplan bereit:\n* Legt die Hexte, die 15 Kreaturplättchen, den Gegenstand Gibt und 3 schwarze Würfel bereit.\n* Legen **Sternchen auf D, H und N** der Legendenleiste.\n\n*In Andor trug sich eine Geschichte zu, die Ging so:....*\n\nStellt alle Helden auf das Feld **57.**\n\n***\n**Aufgabe:**\nDie Helden müssen die Burg verteidigen und den **die Dunkelheit** daran hindern, alle Bauern zu verschlingen bevor der Erzähler den Buchstaben **Feld H** erreicht hat.\n***',
                id: 1
            },
            {
                type: 'custom',
                name: 'In der Dunkelheit',
                slug: 'in-der-dunkelheit',
                subname: 'Diese Karte wird aufgedeckt, sobald die Dunkelheit in der Burg ist',
                text: '*Nach dem Sieg über den Drachen Tarok ist es Varkur gelungen, ein Drachenei in seinen Besitz zu bringen. Einen zweiten Drachen würde Andor nicht überleben, doch glücklicherweise konnten die Helden das Drachenei stehlen. Doch die eigentliche Aufgabe fängt gerade erst an: Um das Drachenei zu zerstören, müssen die Helden mehr altes Wissen über die Drachen zusammentragen und gleichzeitig den Bewohnern Andors helfen, sich von Taroks Angriff zu erholen.*\n\n***\n**Legendenziel:**\nAlle Feld um die Brug (schaut auf dem Set nach, um sie zu finden) müssen von der Dunkelheit befreit sein.\n***\n**Wichtig:** Für jeden Feld, das ein Held die Dunkelheit bekämpft, muss der Held Willenspunkte abgeben:\nbei **2** Spielern **pro Feld 2 Willenspunkte**\nbei **3** Spielern **pro Feld 3 Willenspunkte**\nbei **4** Spielern **pro Feld 4 Willenspunkte**\n',
                id: 2
            },
            {
                type: 'end',
                name: 'N',
                slug: 'N',
                success: 'Die Legende nahm ein **gutes Ende,** wenn ...\n... der König in der Burg ist und ...\n... die Burg erfolgreich verteidigt wurde.\n\n*Es war der Eskorte des Königs zu verdanken, dass dieser noch einmal auf seine Burg zurückkehrte. Der Regen hörte endlich auf und ein Regenboden spannte sich über den Innenhof.*',
                failure: 'Die Legende nahm ein **böses Ende**, wenn ...\n... der König **nicht** in der Burg ist ...\n... die Burg **nicht** erfolgreich verteidigt wurde.\n\nWenn ihr den Schwierigkeitsgrad der Legende etwas senden wollt, spielt doch einfach besser.',
                id: 3
            },
            {
                type: 'put',
                name: 'Der Handel',
                slug: 'der-handel',
                text: '*Wie so oft begab es sich, dass Garzwog den Helden einen Handel anbot.*\nJedem Helden ist es nun einmalig möglich **2 Stärkepunkte** im tausch gegen **6 Gold** zu erhalten.\n',
                id: 4
            }
        ]
    }
};

export function getSampleLegend(lang = 'fr') {
    const normalizedLang = typeof lang === 'string' ? lang.slice(0, 2).toLowerCase() : 'fr';
    const selected = sampleLegendsByLocale[normalizedLang] || sampleLegendsByLocale.fr;
    return JSON.parse(JSON.stringify(selected));
}

export const sampleLegend = sampleLegendsByLocale.de;