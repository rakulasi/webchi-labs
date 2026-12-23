import test from 'node:test'
import assert from 'node:assert/strict'
import {flatten, recipeTree, sort} from '../modules/ingredients.js'
import {crepes} from '../mock/crepes.js'

test('3.3 — глубина, пустые группы и порядок', () => {
    assert.deepEqual(flatten([1, [], [2, [3, [4]]], 5]), [1, 2, 3, 4, 5])
    assert.deepEqual(flatten([]), [])
})
test('3.3 — повторы, объекты и неизменность входа', () => {
    const item = {name: 'Сахар'}
    const original = Object.freeze([Object.freeze([item]), item, null, 0])
    assert.deepEqual(flatten(original), [item, item, null, 0])
})
test('3.3 — тесто раскрывается, обычное сырьё сохраняется', () => {
    const recipe = crepes.find(c => c.code === 'ТК-020')
    assert.deepEqual(flatten(recipeTree(recipe.ingredients)),
        ['Мука пшеничная', 'Соль', 'Молоко', 'Яйцо', 'Масло сливочное', 'Сахар'])
})
test('3.4 — обе сортировки', () => {
    assert.equal(sort('Крем Банан'), 'Аабнн Екмр')
    assert.equal(sort('Москва Казань'), 'Аазкнь Авкмос')
})
test('3.4 — пробелы, регистр, повторы, знаки', () => {
    assert.equal(sort('  КРЕМ, крем! '), 'Екмр Екмр')
    assert.equal(sort(' ... '), '')
})
test('3.4 — русский алфавит и латиница', () => {
    assert.equal(sort('жёе'), 'Еёж')
    assert.equal(sort('tea Bean'), 'Aben Aet')
})
