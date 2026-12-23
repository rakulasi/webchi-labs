// Учебная детализация полуфабрикатов. Цены и нормы остаются в техкарте.
const preparations = new Map([
    ['Тесто пшеничное (ТК-002)', [['Мука пшеничная', 'Соль'], ['Молоко', 'Яйцо']]],
    ['Тесто гречневое (ТК-001)', [['Мука гречневая', 'Соль'], 'Вода']],
    ['Сахарный сироп', ['Сахар', 'Вода']]
])

export function recipeTree(ingredients) {
    return ingredients.map(({name}) => preparations.get(name) ?? name)
}

// 3.3. Один результат для всех уровней, исходная структура сохраняется.
export function flatten(items) {
    const result = []
    function visit(group) {
        for (const item of group) {
            if (Array.isArray(item)) visit(item)
            else result.push(item)
        }
    }
    visit(items)
    return result
}

// 3.4. Сравнение по русскому алфавиту, в том числе для ё.
const alphabet = new Intl.Collator('ru').compare

export function sort(sentence) {
    const words = sentence.normalize('NFC').toLowerCase().match(/\p{L}+/gu) ?? []
    const rearranged = words.map(word => [...word].sort(alphabet).join(''))
    return rearranged.sort(alphabet)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}
