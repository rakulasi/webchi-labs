import {escapeHTML} from "../../modules/escape.js";

const crepeCategories = ['Галеты', 'Сладкие крепы', 'Напитки']
const ingredientUnits = ['кг', 'л']

export class CrepeFormComponent {
    constructor(parent) {
        this.parent = parent
    }

    getCategoryOptionsHTML(currentCategory) {
        const categories = currentCategory && !crepeCategories.includes(currentCategory)
            ? [...crepeCategories, currentCategory]
            : crepeCategories
        return categories.map((category) => {
            const selected = category === currentCategory ? 'selected' : ''
            return `<option value="${escapeHTML(category)}" ${selected}>${escapeHTML(category)}</option>`
        }).join('')
    }

    getUnitOptionsHTML(currentUnit) {
        const units = currentUnit && !ingredientUnits.includes(currentUnit)
            ? [...ingredientUnits, currentUnit]
            : ingredientUnits
        return units.map((unit) => {
            const selected = unit === currentUnit ? 'selected' : ''
            return `<option value="${escapeHTML(unit)}" ${selected}>${escapeHTML(unit)}</option>`
        }).join('')
    }

    getIngredientRowHTML(ingredient) {
        return (
            `
                <tr class="ingredient-row">
                    <td><input class="form-control" name="ingredientName" type="text" value="${escapeHTML(ingredient.name)}" placeholder="Ингредиент"></td>
                    <td><input class="form-control" name="ingredientNet" type="number" min="0" step="any" value="${escapeHTML(ingredient.net)}"></td>
                    <td><input class="form-control" name="ingredientLoss" type="number" min="0" max="99" step="1" value="${escapeHTML(ingredient.loss)}"></td>
                    <td><input class="form-control" name="ingredientPrice" type="number" min="0" step="any" value="${escapeHTML(ingredient.pricePerKg)}"></td>
                    <td><select class="form-select" name="ingredientUnit">${this.getUnitOptionsHTML(ingredient.unit)}</select></td>
                </tr>
            `
        )
    }

    getHTML(crepe) {
        const ingredientRows = crepe.ingredients.map((ingredient) => this.getIngredientRowHTML(ingredient)).join('')
        return (
            `
                <form id="crepe-form" class="card crepe-form">
                    <div class="crepe-form__grid">
                        <label class="crepe-form__field">
                            <span>Номер техкарты</span>
                            <input class="form-control" name="code" type="text" value="${escapeHTML(crepe.code)}" placeholder="ТК-040" required>
                        </label>
                        <label class="crepe-form__field crepe-form__field--wide">
                            <span>Название позиции</span>
                            <input class="form-control" name="title" type="text" value="${escapeHTML(crepe.title)}" placeholder="Креп с карамелью" required>
                        </label>
                        <label class="crepe-form__field">
                            <span>Категория</span>
                            <select class="form-select" name="category">${this.getCategoryOptionsHTML(crepe.category)}</select>
                        </label>
                        <label class="crepe-form__field">
                            <span>Цена продажи, ₽</span>
                            <input class="form-control" name="crepePrice" type="number" min="0" step="any" value="${escapeHTML(crepe.crepePrice || '')}" required>
                        </label>
                        <label class="crepe-form__field crepe-form__field--wide">
                            <span>Фото (путь)</span>
                            <input class="form-control" name="photo" type="text" value="${escapeHTML(crepe.photo)}" placeholder="assets/crepes/sugar.jpg">
                        </label>
                        <label class="crepe-form__field crepe-form__field--wide">
                            <span>Упаковка</span>
                            <input class="form-control" name="packagingName" type="text" value="${escapeHTML(crepe.packaging.name)}" placeholder="Крафт-уголок">
                        </label>
                        <label class="crepe-form__field">
                            <span>Стоимость упаковки, ₽</span>
                            <input class="form-control" name="packagingCost" type="number" min="0" step="any" value="${escapeHTML(crepe.packaging.cost)}">
                        </label>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-sm crepe-form__ingredients">
                            <thead>
                                <tr>
                                    <th>Ингредиент</th>
                                    <th>Нетто, г</th>
                                    <th>Потери, %</th>
                                    <th>Цена за кг/л, ₽</th>
                                    <th>Ед.</th>
                                </tr>
                            </thead>
                            <tbody id="ingredient-rows">${ingredientRows}</tbody>
                        </table>
                    </div>
                    <div class="d-flex flex-wrap justify-content-between gap-2">
                        <button id="add-ingredient-button" class="btn btn-outline-dark" type="button">+ Ингредиент</button>
                        <button id="save-crepe-button" class="btn btn-dark" type="submit">Сохранить</button>
                    </div>
                </form>
            `
        )
    }

    getIngredients() {
        const ingredients = []
        const ingredientRows = this.form.querySelectorAll('.ingredient-row')
        for (const [index, row] of ingredientRows.entries()) {
            const name = row.querySelector('[name="ingredientName"]').value.trim()
            const net = row.querySelector('[name="ingredientNet"]').value
            const loss = Number(row.querySelector('[name="ingredientLoss"]').value)
            const pricePerKg = row.querySelector('[name="ingredientPrice"]').value
            const unit = row.querySelector('[name="ingredientUnit"]').value
            if (!name && net === '' && pricePerKg === '' && loss === 0) {
                continue
            }
            if (!name || net === '' || pricePerKg === '') {
                throw new Error(`В строке ${index + 1} укажи название ингредиента, нетто и цену за кг/л`)
            }
            ingredients.push({name, net: Number(net), loss, pricePerKg: Number(pricePerKg), unit})
        }
        return ingredients
    }

    getCrepeData() {
        const crepeFields = new FormData(this.form)
        const code = crepeFields.get('code').trim()
        const title = crepeFields.get('title').trim()
        const crepePrice = Number(crepeFields.get('crepePrice'))
        if (!code || !title) {
            throw new Error('Укажи номер техкарты и название позиции')
        }
        if (!Number.isFinite(crepePrice) || crepePrice <= 0) {
            throw new Error('Укажи цену продажи больше нуля')
        }
        return {
            code,
            title,
            category: crepeFields.get('category'),
            photo: crepeFields.get('photo').trim(),
            crepePrice,
            packaging: {
                name: crepeFields.get('packagingName').trim(),
                cost: Number(crepeFields.get('packagingCost'))
            },
            ingredients: this.getIngredients()
        }
    }

    addListeners(saveCrepe) {
        this.form.addEventListener('submit', (event) => {
            event.preventDefault()
            saveCrepe()
        })
        this.form.querySelector('#add-ingredient-button').addEventListener('click', () => {
            const emptyIngredient = {name: '', net: '', loss: 0, pricePerKg: '', unit: 'кг'}
            this.form.querySelector('#ingredient-rows').insertAdjacentHTML('beforeend', this.getIngredientRowHTML(emptyIngredient))
        })
    }

    render(crepe, saveCrepe) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(crepe))
        this.form = this.parent.querySelector('#crepe-form')
        this.saveButton = this.form.querySelector('#save-crepe-button')
        this.addListeners(saveCrepe)
    }
}
