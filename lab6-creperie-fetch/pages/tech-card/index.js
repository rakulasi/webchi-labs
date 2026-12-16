import {HeaderComponent} from "../../components/header/index.js";
import {TechCardComponent} from "../../components/tech-card/index.js";
import {MenuPage} from "../menu/index.js";
import {CrepeFormPage} from "../crepe-form/index.js";
import {crepeApi} from "../../modules/crepeApi.js";
import {normalizeCrepe} from "../../modules/crepeData.js";

export class TechCardPage {
    constructor(parent, crepeId) {
        this.parent = parent
        this.crepeId = crepeId
    }

    getHTML() {
        return (
            `
                <div id="tech-card-page" class="page" data-crepe-id="${this.crepeId}">
                    <div class="page-head">
                        <p id="tech-card-status" class="menu-status" role="status"></p>
                        <button id="edit-crepe-button" class="btn btn-dark" type="button">Редактировать</button>
                    </div>
                </div>
            `
        )
    }

    showStatus(message) {
        this.techCardRoot.querySelector('#tech-card-status').textContent = message
    }

    async getCrepe() {
        this.showStatus('Загрузка техкарты...')
        try {
            const crepe = await crepeApi.getCrepe(this.crepeId)
            if (!this.techCardRoot.isConnected) {
                return
            }
            this.showStatus('')
            const techCard = new TechCardComponent(this.techCardRoot)
            techCard.render(normalizeCrepe(crepe))
        } catch (error) {
            if (this.techCardRoot.isConnected) {
                this.showStatus(error.message)
            }
        }
    }

    clickEdit() {
        const crepeFormPage = new CrepeFormPage(this.parent, this.crepeId)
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
        this.techCardRoot = this.parent.querySelector('#tech-card-page')
        this.techCardRoot.querySelector('#edit-crepe-button').addEventListener('click', this.clickEdit.bind(this))

        this.getCrepe()
    }
}
