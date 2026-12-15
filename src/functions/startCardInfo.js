/**
 * Regroupe les cartes par nom (insensible à la casse et aux espaces superflus)
 * et retourne une chaîne du type : 'A1, A2, 3x La cachette de Varkur'
 *
 * @param {Array<{ name?: string }>} cards
 * @returns {string}
 */
export function formatGroupedCardNames(cards = []) {
    const grouped = new Map();

    for (const card of cards) {
        const cleanName = (card?.name ?? '').trim().replace(/\s+/g, ' ');
        if (!cleanName) {
            continue;
        }

        const key = cleanName.toLocaleLowerCase();
        const existing = grouped.get(key);

        if (existing) {
            existing.count += 1;
        } else {
            grouped.set(key, { name: cleanName, count: 1 });
        }
    }

    const formattedItems = [];
    for (const { name, count } of grouped.values()) {
        if (count > 1) {
            formattedItems.push(`${count}x ${name}`);
        } else {
            formattedItems.push(name);
        }
    }

    return formattedItems.join(', ');
}