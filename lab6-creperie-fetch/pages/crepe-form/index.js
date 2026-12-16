import {HeaderComponent} from "../../components/header/index.js";
import {CrepeFormComponent} from "../../components/crepe-form/index.js";
import {MenuPage} from "../menu/index.js";
import {TechCardPage} from "../tech-card/index.js";
import {crepeApi} from "../../modules/crepeApi.js";
import {normalizeCrepe} from "../../modules/crepeData.js";

const emptyCrepe = {
    code: '',
    title: '',
    category: 'Сладкие крепы',
    photo: '',
    crepePrice: '',
    packaging: {name: '', cost: 0},
    ingredients: [{name: '', net: '', loss: 0, pricePerKg: '', unit: 'кг'}]
}

export class CrepeFormPage {
    constructor(parent, crepeId) {
        this.parent = parent
        this.crepeId = crepeId
    }

    getHTML() {
        const title = this.crepeId ? 'Редактирование позиции' : 'Новая позиция меню'
        return (
            `
                <div id="crepe-form-page" class="page" data-crepe-id="${this.crepeId}">
                    <div class="page-head">
                        <h1 class="page-title">${title}</h1>
                    </div>
                    <p id="crepe-form-status" class="menu-status" role="status"></p>
                </div>
            `
        )
    }

    showStatus(message) {
        this.formRoot.querySelector('#crepe-form-status').textContent = message
    }

    renderForm(crepe) {
        const crepeForm = new CrepeFormComponent(this.formRoot)
        crepeForm.render(crepe, () => this.saveCrepe(crepeForm))
    }

    async getCrepe() {
        this.showStatus('Загрузка позиции...')
        try {
            const crepe = await crepeApi.getCrepe(this.crepeId)
            if (!this.formRoot.isConnected) {
                return
            }
            this.showStatus(`Позиция [${crepe.code}] загружена с сервера`)
            this.renderForm(normalizeCrepe(crepe))
        } catch (error) {
            if (this.formRoot.isConnected) {
                this.showStatus(error.message)
            }
        }
    }

    async saveCrepe(crepeForm) {
        const saveButton = crepeForm.saveButton
        if (saveButton.disabled) {
            return
        }
        saveButton.disabled = true
        try {
            const crepeData = crepeForm.getCrepeData()
            this.showStatus('Сохранение позиции...')
            const savedCrepe = this.crepeId
                ? await crepeApi.updateCrepe(this.crepeId, crepeData)
                : await crepeApi.createCrepe(crepeData)
            if (this.formRoot.isConnected) {
                const techCardPage = new TechCardPage(this.parent, savedCrepe.id)
                techCardPage.render()
            }
        } catch (error) {
            if (this.formRoot.isConnected) {
                this.showStatus(error.message)
            }
        } finally {
            saveButton.disabled = false
        }
    }

    clickHome() {
        const menuPage = new MenuPage(this.parent)
        menuPage.render()
    }

    render() {
        this.parent.innerHTML = ''
        const header = new HeaderComponent(this.parent)
        header.render(this.clickHome.bind(this))

        this.parent.insertAdjacentHTML('beforeend', this.getHTML())
        this.formRoot = this.parent.querySelector('#crepe-form-page')

        if (this.crepeId) {
            this.getCrepe()
        } else {
            this.renderForm(emptyCrepe)
        }
    }
}
