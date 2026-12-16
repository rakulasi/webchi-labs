class CrepeUrls {
    getCrepes(title) {
        const params = new URLSearchParams()
        if (title) {
            params.set('title', title)
        }
        const query = params.toString()
        return query ? `/crepes?${query}` : '/crepes'
    }

    getCrepeById(crepeId) {
        return `/crepes/${crepeId}`
    }
}

export const crepeUrls = new CrepeUrls()
