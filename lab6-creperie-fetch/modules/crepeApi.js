import {crepeUrls} from './crepeUrls.js';

class CrepeApi {
    getCrepes(title) {
        return this.request(crepeUrls.getCrepes(title))
    }

    getCrepe(crepeId) {
        return this.request(crepeUrls.getCrepeById(crepeId))
    }

    createCrepe(crepeData) {
        return this.request(crepeUrls.getCrepes(), 'POST', crepeData)
    }

    updateCrepe(crepeId, crepeData) {
        return this.request(crepeUrls.getCrepeById(crepeId), 'PATCH', crepeData)
    }

    deleteCrepe(crepeId) {
        return this.request(crepeUrls.getCrepeById(crepeId), 'DELETE')
    }

    async request(url, method = 'GET', crepeData) {
        const options = {method}
        if (crepeData !== undefined) {
            options.headers = {'Content-Type': 'application/json'}
            options.body = JSON.stringify(crepeData)
        }

        let response
        try {
            response = await fetch(url, options)
        } catch {
            throw new Error('Не удалось связаться с сервером креперии')
        }

        if (response.status === 204) {
            return null
        }

        let answer
        try {
            answer = await response.json()
        } catch {
            throw new Error(`Ответ сервера не удалось прочитать (HTTP ${response.status})`)
        }

        if (!response.ok) {
            const message = answer?.error || 'Не удалось выполнить запрос'
            throw new Error(`${message} (HTTP ${response.status})`)
        }
        return answer
    }
}

export const crepeApi = new CrepeApi()
