public with sharing class ServiceHubLoginController {

    @AuraEnabled
    public static String loginUser(
        String username,
        String password,
        String startUrl
    ) {

        if (String.isBlank(username) ||
            String.isBlank(password)) {

            throw new AuraHandledException(
                'Please enter your username and password.'
            );
        }

        String safeRedirect = '/ServiceHub/s/';

        // Allow only approved internal destinations
        if (startUrl == '/ServiceHub/s/track-complaint' ||
            startUrl == '/s/track-complaint') {

            safeRedirect = '/ServiceHub/s/track-complaint';

        } else if (startUrl == '/ServiceHub/s/faq') {

            safeRedirect = '/ServiceHub/s/faq';

        } else if (startUrl == '/ServiceHub/s/contactsupport') {

            safeRedirect = '/ServiceHub/s/contactsupport';
        }

        try {

            PageReference loginPage = Site.login(
                username.trim(),
                password,
                safeRedirect
            );

            if (loginPage != null) {
                return loginPage.getUrl();
            }

            throw new AuraHandledException(
                'Invalid username or password.'
            );

        } catch (Exception e) {

            throw new AuraHandledException(
                'Unable to sign in. Please check your credentials.'
            );
        }
    }
}