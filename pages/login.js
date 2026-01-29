// import { test, expect } from '@playwright/test';
export class LoginPage {

    constructor(page) {
        this.page = page
        this.username_textbox = page.getByRole('textbox', { name: 'Username' })
        this.password_textbox = page.getByRole('textbox', { name: 'Password' })
        this.login_button = page.getByRole('button', { name: ' Login' })

    }
    
    async connexion(lien){
         await this.page.goto(lien);
    }

    async loginFunction(username, password){
        await this.username_textbox.fill(username)
        await this.password_textbox.fill(password)
        await this.login_button.click()
    }


}