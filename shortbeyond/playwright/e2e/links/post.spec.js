import { test, expect } from '../../support/fixtures'

import { getUserWithLink } from '../../support/factories/user'

test.describe('POST /auth/links', () => {

    const user = getUserWithLink()

    let token

    test.beforeEach(async ({ auth }) => {
        await auth.createUser(user)
        token = await auth.getToken(user)
    })

    test('deve encurtar um novo link', async ({ links }) => {
        const response = await links.createLink(user.link, token)
        expect(response.status()).toBe(201)

        const { data, message } = await response.json()

        const body = await response.json()
        expect(body.data).toHaveProperty('id')
        expect(body.data).toHaveProperty('original_url', user.link.original_url)
        expect(body.data).toHaveProperty('title', user.link.title)
        expect(body.data.short_code).toMatch(/^[A-Za-z0-9]{5}$/)
        expect(message).toBe('Link criado com sucesso')
    })

    test('não deve encurtar quando a url original não é informada', async ({ links }) => {
        const response = await links.createLink({ ...user.link, original_url: '' }, token)
        expect(response.status()).toBe(400)

        const { message } = await response.json()
        expect(message).toBe("O campo 'OriginalURL' é obrigatório")
    })

    test('não deve encurtar quando o título não é informada', async ({ links }) => {
        const response = await links.createLink({ ...user.link, title: '' }, token)
        expect(response.status()).toBe(400)

        const { message } = await response.json()
        expect(message).toBe("O campo 'Title' é obrigatório")
    })

    test('não deve encurtar quando a url original não é válida', async ({ links }) => {
        const response = await links.createLink({ ...user.link, original_url: 'teste@teste.com' }, token)
        expect(response.status()).toBe(400)

        const { message } = await response.json()
        expect(message).toBe("O campo 'OriginalURL' deve ser uma URL válida")
    })

})