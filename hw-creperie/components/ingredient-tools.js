import {recipeTree, flatten, sort} from '../modules/ingredients.js'

export function renderIngredientTools(parent, crepe) {
    parent.querySelector('.recipe-tools').insertAdjacentHTML('afterend', `
        <section class="card ingredient-tools">
            <div class="ingredient-head">
                <h2 class="tc-label">Состав рецепта · 3.3</h2>
                <div class="btn-group" role="group" aria-label="Вид состава">
                    <button class="btn btn-outline-dark" aria-pressed="true">Структура</button>
                    <button class="btn btn-outline-dark" aria-pressed="false">Сырьё</button>
                </div>
            </div>
            <div class="ingredient-view" aria-live="polite"></div>
            <small>Учебная разбивка полуфабрикатов. Стоимость считается по исходной техкарте.</small>
            <details>
                <summary>Сортировка букв и слов · 3.4</summary>
                <label>Названия ингредиентов
                    <input class="form-control" name="ingredientsText" autocomplete="off">
                </label>
                <small>Сначала сортируем буквы в каждом слове, затем сами слова.</small>
                <output aria-live="polite"></output>
                <button class="btn btn-light btn-sm">Вернуть состав</button>
            </details>
        </section>`)
    const section = parent.querySelector('.ingredient-tools')
    const view = section.querySelector('.ingredient-view')
    const buttons = section.querySelectorAll('.btn-group button')
    const tree = recipeTree(crepe.ingredients)
    const raw = flatten(tree)

    function display(flat) {
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', flat === (i === 1)))
        view.replaceChildren()
        const names = flat ? raw : crepe.ingredients.map(item => item.name)
        names.forEach((name, i) => {
            const row = document.createElement('div')
            row.textContent = name
            if (!flat && Array.isArray(tree[i])) {
                const parts = document.createElement('small')
                parts.textContent = tree[i].map(group =>
                    Array.isArray(group) ? group.join(' + ') : group).join('  ·  ')
                row.append(parts)
            }
            view.append(row)
        })
    }
    buttons[0].onclick = () => display(false)
    buttons[1].onclick = () => display(true)
    display(false)

    const input = section.querySelector('input')
    const output = section.querySelector('output')
    const update = () => { output.textContent = sort(input.value) || 'Введите слова' }
    const reset = () => {
        input.value = raw.join(', ')
        update()
    }
    input.addEventListener('input', update)
    section.querySelector('details button').onclick = reset
    reset()
}
