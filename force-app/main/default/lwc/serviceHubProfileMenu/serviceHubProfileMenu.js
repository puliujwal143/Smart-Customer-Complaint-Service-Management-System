import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';

import USER_ID from '@salesforce/user/Id';
import IS_GUEST from '@salesforce/user/isGuest';
import NAME_FIELD from '@salesforce/schema/User.Name';
import BASE_PATH from '@salesforce/community/basePath';

export default class ServiceHubProfileMenu extends NavigationMixin(
    LightningElement
) {

    isMenuOpen = false;
    userName = 'Customer';

    // Retrieve logged-in user information

    @wire(getRecord, {
        recordId: USER_ID,
        fields: [NAME_FIELD]
    })
    wiredUser({ data, error }) {

        if (data && !IS_GUEST) {
            this.userName =
                getFieldValue(data, NAME_FIELD) || 'Customer';
        } else if (error) {
            this.userName = 'Customer';
        }
    }

    // Generate dynamic avatar initials

    get initials() {

        return this.userName
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(name => name.charAt(0))
            .join('')
            .toUpperCase();
    }

    // Dropdown arrow animation

    get arrowClass() {

        return this.isMenuOpen
            ? 'profile-arrow arrow-open'
            : 'profile-arrow';
    }

    // Open and close dropdown

    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
    }

    closeMenu() {
        this.isMenuOpen = false;
    }

    // Navigate to Home

    navigateHome() {

        this.closeMenu();

        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: {
                name: 'Home'
            }
        });
    }

    // Navigate to My Profile

    navigateProfile() {

        this.closeMenu();

        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: USER_ID,
                objectApiName: 'User',
                actionName: 'view'
            }
        });
    }

    // Salesforce Logout

    handleLogout() {

        this.closeMenu();

        const sitePath = BASE_PATH.replace(/\/s\/?$/, '');

        window.location.assign(
            `${sitePath}/secur/logout.jsp`
        );
    }
}