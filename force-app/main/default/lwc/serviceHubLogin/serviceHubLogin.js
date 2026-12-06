import { LightningElement } from 'lwc';
import loginUser from '@salesforce/apex/ServiceHubLoginController.loginUser';

export default class ServiceHubLogin extends LightningElement {

    username = '';
    password = '';
    errorMessage = '';
    isLoading = false;

    forgotPasswordUrl = '/ServiceHub/s/login/ForgotPassword';
    registerUrl = '/ServiceHub/s/login/SelfRegister';

    handleUsernameChange(event) {
        this.username = event.target.value;
        this.errorMessage = '';
    }

    handlePasswordChange(event) {
        this.password = event.target.value;
        this.errorMessage = '';
    }

    getStartUrl() {

        const params = new URLSearchParams(
            window.location.search
        );

        return params.get('startURL') ||
               params.get('startUrl') ||
               params.get('starturl') ||
               '/ServiceHub/s/';
    }

    async handleLogin(event) {

        event.preventDefault();

        if (this.isLoading) {
            return;
        }

        this.errorMessage = '';

        if (!this.username.trim()) {
            this.errorMessage = 'Please enter your username.';
            return;
        }

        if (!this.password) {
            this.errorMessage = 'Please enter your password.';
            return;
        }

        this.isLoading = true;

        try {

            const redirectUrl = await loginUser({
                username: this.username.trim(),
                password: this.password,
                startUrl: this.getStartUrl()
            });

            if (redirectUrl) {

                this.password = '';
                window.location.assign(redirectUrl);

            } else {

                this.errorMessage =
                    'Invalid username or password. Please try again.';
            }

        } catch (error) {

            this.errorMessage =
                'Unable to sign in. Please check your credentials and try again.';

        } finally {

            this.isLoading = false;

        }
    }
}