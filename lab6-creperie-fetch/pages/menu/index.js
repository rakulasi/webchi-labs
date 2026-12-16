import {HeaderComponent} from "../../components/header/index.js";
import {MenuFilterComponent} from "../../components/menu-filter/index.js";
import {CrepeCardComponent} from "../../components/crepe-card/index.js";
import {TechCardPage} from "../tech-card/index.js";
import {CrepeFormPage} from "../crepe-form/index.js";
import {crepeApi} from "../../modules/crepeApi.js";
import {normalizeCrepe} from "../../modules/crepeData.js";
import {getFoodCost} from "../../modules/calc.js";
import {foodCostLimit} from "../../modules/consts.js";

export class MenuPage {
    constructor(parent) {
        this.parent = parent
        this.menuFilter = {title: '', crepeLimit: null, onlyHighFoodCost: false}
        this.crepes = []
        this.requestNumber = 0
    }

    getHTML() {
        return (
            `
                <div class="page">
                    <div class="page-head">
                        <h1 class="page-title">Меню и техкарты</h1>
                        <div class="page-head__actions">
                            <button id="new-crepe-button" class="btn btn-dark" type="button">+ Новая позиция</button>
                            <button id="add-crepe-button" class="btn btn-outline-dark" type="button">Копия первой позиции</button>
                        </div>
                    </div>
                    <div id="menu-filter-place"></div>
                    <p id="menu-status" class="menu-status" role="status"></p>
                    <div id="menu-grid" class="menu-grid"></div>
                </div>
            `
        )
    }

    showStatus(message) {
        this.menuStatus.textContent = message
    }

    async getCrepes() {
        this.requestNumber += 1
        const requestNumber = this.requestNumber
        this.showStatus('Загрузка меню...')
        try {
            const crepes = await crepeApi.getCrepes(this.menuFilter.title)
            if (requestNumber !== this.requestNumber || !this.menuRoot.isConnected) {
                return
            }
            this.crepes = crepes.map(normalizeCrepe)
            this.renderCrepes()
        } catch (error) {
            if (requestNumber !== this.requestNumber || !this.menuRoot.isConnected) {
                return
            }
            this.crepes = []
            this.menuRoot.innerHTML = ''
            this.showStatus(error.message)
        }
    }

    getVisibleCrepes() {
        const foodCostCrepes = this.crepes.filter((crepe) => {
            return !this.menuFilter.onlyHighFoodCost || getFoodCost(crepe) > foodCostLimit
        })
        return this.menuFilter.crepeLimit ? foodCostCrepes.slice(0, this.menuFilter.crepeLimit) : foodCostCrepes
    }

    renderCrepes() {
        this.menuRoot.innerHTML = ''
        const visibleCrepes = this.getVisibleCrepes()
        this.showStatus(visibleCrepes.length > 0
            ? `Показано ${visibleCrepes.length} из ${this.crepes.length}`
            : 'Позиции не найдены')

        visibleCrepes.forEach((crepe) => {
            const crepeCard = new CrepeCardComponent(this.menuRoot)
            crepeCard.render(crepe, this.clickOpen.bind(this), this.clickDelete.bind(this))
        })
    }

    changeFilter(menuFilter) {
        const titleChanged = menuFilter.title !== this.menuFilter.title
        this.menuFilter = menuFilter
        if (titleChanged) {
            this.getCrepes()
        } else {
            this.renderCrepes()
        }
    }

    async clickAdd(event) {
        const firstCrepe = this.crepes[0]
        if (!firstCrepe) {
            this.showStatus('Нечего копировать: список пуст')
            return
        }
        const {id, ...crepeData} = firstCrepe
        crepeData.title = `${firstCrepe.title} (копия)`
        const copyButton = event.currentTarget
        copyButton.disabled = true
        try {
            await crepeApi.createCrepe(crepeData)
            if (this.menuRoot.isConnected) {
                await this.getCrepes()
            }
        } catch (error) {
            if (this.menuRoot.isConnected) {
                this.showStatus(error.message)
            }
        } finally {
            copyButton.disabled = false
        }
    }

    async clickDelete(event) {
        const deleteButton = event.currentTarget
        const crepeId = Number(deleteButton.dataset.crepeId)
        deleteButton.disabled = true
        try {
            await crepeApi.deleteCrepe(crepeId)
            if (this.menuRoot.isConnected) {
                await this.getCrepes()
            }
        } catch (error) {
            if (this.menuRoot.isConnected) {
                this.showStatus(error.message)
            }
        } finally {
            deleteButton.disabled = false
        }
    }

    clickOpen(e) {
        const crepeId = Number(e.currentTarget.dataset.crepeId)
        const techCardPage = new TechCardPage(this.parent, crepeId)
        techCardPage.render()
    }

    clickNew() {
        const crepeFormPage = new CrepeFormPage(this.parent, null)
        crepeFormPage.render()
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
        this.menuRoot = this.parent.querySelector('#menu-grid')
        this.menuStatus = this.parent.querySelector('#menu-status')
        document.getElementById('new-crepe-button').addEventListener('click', this.clickNew.bind(this))
        document.getElementById('add-crepe-button').addEventListener('click', this.clickAdd.bind(this))

        const menuFilter = new MenuFilterComponent(document.getElementById('menu-filter-place'))
        menuFilter.render(this.changeFilter.bind(this))

        this.getCrepes()
    }
}
