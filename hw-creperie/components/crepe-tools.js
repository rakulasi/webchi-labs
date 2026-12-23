import {renderIngredientTools} from './ingredient-tools.js'
import {countCrepePrefixes} from '../modules/prefixes.js'
import {showCrepeModel} from '../modules/crepeModel.js'

export class CrepeTools {
    render(parent, crepe) {
        const stem = crepe.photo.split('/').pop().split('.')[0]
        const family = {Галеты: 'galette', Напитки: 'drink'}[crepe.category] || 'crepe'
        const recipe = {slug: family + stem, labels: [family.slice(0, 3), family, stem, family + stem]}
        parent.querySelector('.tc-hero').insertAdjacentHTML('afterend', `
            <section class="card recipe-tools" aria-label="Инструменты техкарты">
                <div>
                    <h2 class="tc-label">Подача крепа · 3D</h2>
                    <div class="crepe-view">
                        <canvas aria-label="Креп с шоколадом и ягодами"></canvas>
                        <span role="status">Загрузка модели…</span>
                        <button class="btn btn-light btn-sm" type="button">Сбросить вид</button>
                    </div>
                    <small>Тяните для вращения. Масштаб — колёсиком или двумя пальцами.</small>
                </div>
                <form class="recipe-tags">
                    <h2 class="tc-label">Метки техкарты</h2>
                    <label>Код рецепта<input name="recipeCode" class="form-control" autocomplete="off"></label>
                    <label>Метки через запятую<input name="recipeTags" class="form-control" autocomplete="off"></label>
                    <small>Считаем метки, с которых начинается код. Используйте строчные латинские буквы.</small>
                    <output aria-live="polite"></output>
                </form>
            </section>`)
        const form = parent.querySelector('.recipe-tags')
        const {recipeCode, recipeTags} = form.elements
        recipeCode.value = recipe.slug
        recipeTags.value = recipe.labels.join(', ')
        const showCount = () => {
            const code = recipeCode.value.trim()
            const labels = recipeTags.value.split(',').map(tag => tag.trim()).filter(Boolean)
            const isLabel = label => /^[a-z]+$/.test(label)
            form.querySelector('output').textContent = isLabel(code) && labels.every(isLabel)
                ? 'Подходящих меток: ' + countCrepePrefixes(labels, code)
                : 'Проверьте код и метки. Допустимы только a–z.'
        }
        form.addEventListener('submit', event => event.preventDefault())
        form.addEventListener('input', showCount)
        showCount()
        renderIngredientTools(parent, crepe)
        return showCrepeModel(parent.querySelector('.crepe-view'))
    }
}
