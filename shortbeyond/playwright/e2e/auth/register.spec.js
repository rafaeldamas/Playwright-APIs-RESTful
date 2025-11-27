import { test, expect } from '../../support/fixtures'
import { getUser } from '../../support/factories/user';

test.describe('POST /auth/register', () => {

    test('deve cadastrar um novo usuario', async ({ auth }) => {

        // Preparação
        const user = getUser()

        // Ação
        const response = await auth.createUser(user)

        // Resultado esperado
        expect(response.status()).toBe(201)

        const responseBody = await response.json()

        expect(responseBody).toHaveProperty('message', 'Usuário cadastrado com sucesso!')
        expect(responseBody.user).toHaveProperty('id')
        expect(responseBody.user).toHaveProperty('name', user.name)
        expect(responseBody.user).toHaveProperty('email', user.email)
        expect(responseBody.user).not.toHaveProperty('password')
    })

    test('não deve cadastrar um novo usuario', async ({ auth }) => {

        // Preparação
        const user = getUser()

        // Ação
        const preCondition = await auth.createUser(user)

        // Resultado esperado
        expect(preCondition.status()).toBe(201)

        const response = await auth.createUser(user)
        expect(response.status()).toBe(400)
        
        const responseBody = await response.json()
        expect(responseBody).toHaveProperty('message', 'Este e-mail já está em uso. Por favor, tente outro.')
    })

    test('não deve cadastrar quando o e-mail está incorreto', async ({ auth }) => {

        // Preparação
        const user = {
            name: 'Rafael Damas',
            email: 'rafael%damas.dev',
            password: 'pwd123'
        }

        // Ação
        const response = await auth.createUser(user)

        // Resultado esperado
        expect(response.status()).toBe(400)

        const responseBody = await response.json()
        expect(responseBody).toHaveProperty('message', "O campo 'Email' deve ser um email válido")
    })

    test('não deve cadastrar quando o nome não é informado', async ({ auth }) => {

        // Preparação
        const user = {
            email: 'rafael@damas.dev',
            password: 'pwd123'
        }

        // Ação
        const response = await auth.createUser(user)

        // Resultado esperado
        expect(response.status()).toBe(400)

        const responseBody = await response.json()
        expect(responseBody).toHaveProperty('message', "O campo 'Name' é obrigatório")
    })

    test('não deve cadastrar quando o email não é informado', async ({ auth }) => {

        // Preparação
        const user = {
            name: 'Rafael Damas',
            password: 'pwd123'
        }

        // Ação
        const response = await auth.createUser(user)

        // Resultado esperado
        expect(response.status()).toBe(400)

        const responseBody = await response.json()
        expect(responseBody).toHaveProperty('message', "O campo 'Email' é obrigatório")
    })

    test('não deve cadastrar quando a senha não é informado', async ({ auth }) => {

        // Preparação
        const user = {
            name: 'Rafael Damas',
            email: 'rafael@damas.dev'
        }

        // Ação
        const response = await auth.createUser(user)

        // Resultado esperado
        expect(response.status()).toBe(400)

        const responseBody = await response.json()
        expect(responseBody).toHaveProperty('message', "O campo 'Password' é obrigatório")
    })
})
