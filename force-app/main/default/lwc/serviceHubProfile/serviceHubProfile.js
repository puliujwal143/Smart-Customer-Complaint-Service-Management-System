import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

import getProfile from '@salesforce/apex/ServiceHubProfileController.getProfile';
import getRecentComplaints from '@salesforce/apex/ServiceHubProfileController.getRecentComplaints';
import getComplaintStats from '@salesforce/apex/ServiceHubProfileController.getComplaintStats';
import updateProfile from '@salesforce/apex/ServiceHubProfileController.updateProfile';

import { refreshApex } from '@salesforce/apex';
import { wire } from 'lwc';

export default class ServiceHubProfile extends NavigationMixin(LightningElement) {

    // ==============================
    // COMPONENT VARIABLES
    // ==============================

    profile = {};
    recentComplaints = [];

    stats = {
        total: 0,
        new: 0,
        inProgress: 0,
        resolved: 0,
        other: 0
    };

    isLoading = true;
    hasError = false;
    errorMessage = '';

    isEditModalOpen = false;
    isSaving = false;
    saveError = '';

    editData = {};

    profileWireResult;
    complaintsWireResult;
    statsWireResult;

    profileLoaded = false;
    complaintsLoaded = false;
    statsLoaded = false;

    loadErrors = {};

    baseUrl = '/ServiceHub/s';

    // ==============================
    // QUICK ACTIONS
    // ==============================

    quickActions = [
        {
            id: 'submit',
            title: 'Submit Complaint',
            description: 'Register a new issue',
            icon: 'utility:add'
        },
        {
            id: 'track',
            title: 'Track Complaint',
            description: 'Check complaint status',
            icon: 'utility:search'
        },
        {
            id: 'support',
            title: 'Contact Support',
            description: 'Connect with our team',
            icon: 'utility:call'
        },
        {
            id: 'faq',
            title: 'Help Center',
            description: 'Find useful answers',
            icon: 'utility:help'
        }
    ];

    // ==============================
    // RETRIEVE CUSTOMER PROFILE
    // ==============================

    @wire(getProfile)
    wiredProfile(result) {

        this.profileWireResult = result;

        const { data, error } = result;

        if (data) {

            this.profile = data;
            this.profileLoaded = true;

            delete this.loadErrors.profile;

        } else if (error) {

            this.profileLoaded = true;

            this.loadErrors.profile =
                'Unable to retrieve your personal information.';
        }

        this.updateLoadingState();
    }

    // ==============================
    // RETRIEVE RECENT COMPLAINTS
    // ==============================

    @wire(getRecentComplaints)
    wiredComplaints(result) {

        this.complaintsWireResult = result;

        const { data, error } = result;

        if (data) {

            this.recentComplaints = data.map(complaint => ({

                ...complaint,

                formattedDate:
                    this.formatDate(complaint.CreatedDate),

                statusClass:
                    this.getStatusClass(complaint.Status)

            }));

            this.complaintsLoaded = true;

            delete this.loadErrors.complaints;

        } else if (error) {

            this.complaintsLoaded = true;

            this.loadErrors.complaints =
                'Unable to retrieve your recent complaints.';
        }

        this.updateLoadingState();
    }

    // ==============================
    // RETRIEVE COMPLAINT STATISTICS
    // ==============================

    @wire(getComplaintStats)
    wiredStats(result) {

        this.statsWireResult = result;

        const { data, error } = result;

        if (data) {

            this.stats = {
                total: data.total || 0,
                new: data.new || 0,
                inProgress: data.inProgress || 0,
                resolved: data.resolved || 0,
                other: data.other || 0
            };

            this.statsLoaded = true;

            delete this.loadErrors.stats;

        } else if (error) {

            this.statsLoaded = true;

            this.loadErrors.stats =
                'Unable to retrieve complaint statistics.';
        }

        this.updateLoadingState();
    }

    // ==============================
    // LOADING AND ERROR HANDLING
    // ==============================

    updateLoadingState() {

        this.isLoading = !(
            this.profileLoaded &&
            this.complaintsLoaded &&
            this.statsLoaded
        );

        const errors = Object.values(this.loadErrors);

        this.hasError = errors.length > 0;

        this.errorMessage = errors.join(' ');
    }

    async loadProfile() {

        this.isLoading = true;

        try {

            await Promise.all([
                refreshApex(this.profileWireResult),
                refreshApex(this.complaintsWireResult),
                refreshApex(this.statsWireResult)
            ]);

        } catch (error) {

            this.hasError = true;

            this.errorMessage =
                'Unable to refresh your profile. Please try again.';

        } finally {

            this.isLoading = false;
        }
    }

    // ==============================
    // CUSTOMER IDENTITY
    // ==============================

    get fullName() {

        return this.profile.Name ||

            [
                this.profile.FirstName,
                this.profile.LastName
            ]
                .filter(Boolean)
                .join(' ') ||

            'Customer';
    }

    get initials() {

        const firstName =
            this.profile.FirstName || '';

        const lastName =
            this.profile.LastName || '';

        const initials =
            firstName.charAt(0) +
            lastName.charAt(0);

        return initials.toUpperCase() || 'CU';
    }

    get isActive() {

        return this.profile.IsActive === true;
    }

    // ==============================
    // CUSTOMER ADDRESS
    // ==============================

    get formattedAddress() {

        return [
            this.profile.Street,
            this.profile.City,
            this.profile.State,
            this.profile.PostalCode,
            this.profile.Country
        ]
            .filter(Boolean)
            .join(', ');
    }

    // ==============================
    // PERSONAL INFORMATION
    // ==============================

    get personalDetails() {

        const details = [
            {
                label: 'Full Name',
                value: this.fullName,
                icon: 'utility:user'
            },
            {
                label: 'Email Address',
                value: this.profile.Email,
                icon: 'utility:email'
            },
            {
                label: 'Phone Number',
                value: this.profile.Phone,
                icon: 'utility:call'
            },
           
            {
                label: 'Address',
                value: this.formattedAddress,
                icon: 'utility:location'
            },
            {
                label: 'Company',
                value: this.profile.CompanyName,
                icon: 'utility:company'
            }
        ];

        return details.map(detail => ({

            ...detail,

            value: detail.value || 'Not provided',

            cssClass: detail.value
                ? 'information-value'
                : 'information-value empty-value'

        }));
    }

    // ==============================
    // COMPLAINT STATISTICS
    // ==============================

    get totalComplaints() {

        return this.stats.total;
    }

    get newComplaints() {

        return this.stats.new;
    }

    get inProgressComplaints() {

        return this.stats.inProgress;
    }

    get resolvedComplaints() {

        return this.stats.resolved;
    }

    get otherComplaints() {

        return this.stats.other;
    }

    get hasOtherComplaints() {

        return this.otherComplaints > 0;
    }

    get hasComplaints() {

        return this.recentComplaints.length > 0;
    }

    // ==============================
    // DYNAMIC DONUT CHART
    // ==============================

    get donutStyle() {

        const total = this.totalComplaints;

        if (total === 0) {

            return 'background: #E5E5D8;';
        }

        const newEnd =
            (this.newComplaints / total) * 100;

        const progressEnd =
            newEnd +
            (this.inProgressComplaints / total) * 100;

        const resolvedEnd =
            progressEnd +
            (this.resolvedComplaints / total) * 100;

        return `
            background: conic-gradient(
                #8E907B 0% ${newEnd}%,
                #995F02 ${newEnd}% ${progressEnd}%,
                #05120D ${progressEnd}% ${resolvedEnd}%,
                #B9B9B9 ${resolvedEnd}% 100%
            );
        `;
    }

    get chartDescription() {

        return `Complaint overview:
            ${this.totalComplaints} total complaints,
            ${this.newComplaints} new,
            ${this.inProgressComplaints} in progress,
            ${this.resolvedComplaints} resolved,
            ${this.otherComplaints} other.`;
    }

    // ==============================
    // COMPLAINT STATUS STYLING
    // ==============================

    getStatusClass(status) {

        const normalizedStatus =
            (status || '').toLowerCase();

        if (normalizedStatus === 'new') {

            return 'status-badge status-new';
        }

        if ([
            'assigned',
            'working',
            'in progress',
            'waiting for customer',
            'reopened'
        ].includes(normalizedStatus)) {

            return 'status-badge status-progress';
        }

        if ([
            'resolved',
            'closed'
        ].includes(normalizedStatus)) {

            return 'status-badge status-resolved';
        }

        return 'status-badge status-other';
    }

    // ==============================
    // DATE FORMATTING
    // ==============================

    formatDate(dateValue) {

        if (!dateValue) {

            return '';
        }

        return new Intl.DateTimeFormat('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        }).format(new Date(dateValue));
    }

    // ==============================
    // OPEN EDIT PROFILE MODAL
    // ==============================

    openEditModal() {

        this.editData = {

            firstName: this.profile.FirstName || '',

            lastName: this.profile.LastName || '',

            phone: this.profile.Phone || '',

            mobilePhone: this.profile.MobilePhone || '',

            street: this.profile.Street || '',

            city: this.profile.City || '',

            state: this.profile.State || '',

            postalCode: this.profile.PostalCode || '',

            country: this.profile.Country || ''
        };

        this.saveError = '';

        this.isEditModalOpen = true;
    }

    // ==============================
    // CLOSE EDIT PROFILE MODAL
    // ==============================

    closeEditModal() {

        if (this.isSaving) {

            return;
        }

        this.isEditModalOpen = false;

        this.saveError = '';

        this.editData = {};
    }

    // ==============================
    // HANDLE INPUT CHANGES
    // ==============================

    handleInputChange(event) {

        if (this.isSaving) {

            return;
        }

        const field = event.target.name;

        const value = event.target.value;

        this.editData = {

            ...this.editData,

            [field]: value
        };
    }

    get saveButtonLabel() {

        return this.isSaving
            ? 'Saving...'
            : 'Save Changes';
    }

    // ==============================
    // SAVE PROFILE CHANGES
    // ==============================

    async saveProfile() {

        if (this.isSaving) {

            return;
        }

        this.saveError = '';

        const inputs = this.template.querySelectorAll(
            'lightning-input, lightning-textarea'
        );

        let isValid = true;

        inputs.forEach(input => {

            input.reportValidity();

            if (!input.checkValidity()) {

                isValid = false;
            }
        });

        if (!isValid) {

            this.saveError =
                'Please correct the highlighted fields.';

            return;
        }

        if (!this.editData.lastName.trim()) {

            this.saveError =
                'Last name is required.';

            return;
        }

        this.isSaving = true;

        try {

            await updateProfile({

                firstName: this.editData.firstName.trim(),

                lastName: this.editData.lastName.trim(),

                phone: this.editData.phone.trim(),

                mobilePhone: this.editData.mobilePhone.trim(),

                street: this.editData.street.trim(),

                city: this.editData.city.trim(),

                state: this.editData.state.trim(),

                postalCode: this.editData.postalCode.trim(),

                country: this.editData.country.trim()

            });

        } catch (error) {

            this.saveError =
                error?.body?.message ||
                'Unable to update your profile. Please try again.';

            this.isSaving = false;

            return;
        }

        this.isEditModalOpen = false;

        this.editData = {};

        try {

            await refreshApex(this.profileWireResult);

        } catch (error) {

            this.hasError = true;

            this.errorMessage =
                'Your changes were saved, but the profile could not refresh. Please try again.';

        } finally {

            this.isSaving = false;
        }
    }

    // ==============================
    // NAVIGATION
    // ==============================

    navigateToComplaints() {

        this[NavigationMixin.Navigate]({

            type: 'comm__namedPage',

            attributes: {
                name: 'My_Complaints__c'
            }
        });
    }

    navigateToSubmit() {

        this.navigateTo('/submit-complaint');
    }

    navigateToTrack() {

        this.navigateTo('/track-complaint');
    }

    navigateToSupport() {

        this[NavigationMixin.Navigate]({

            type: 'comm__namedPage',

            attributes: {
                name: 'Contact_Support_New__c'
            }
        });
    }

    navigateToFAQ() {

        this.navigateTo('/faq');
    }

    // ==============================
    // QUICK ACTION HANDLER
    // ==============================

    handleQuickAction(event) {

        const action =
            event.currentTarget.dataset.action;

        switch (action) {

            case 'submit':

                this.navigateToSubmit();

                break;

            case 'track':

                this.navigateToTrack();

                break;

            case 'support':

                this.navigateToSupport();

                break;

            case 'faq':

                this.navigateToFAQ();

                break;

            default:

                break;
        }
    }

    // ==============================
    // COMMON NAVIGATION METHOD
    // ==============================

    navigateTo(path) {

        this[NavigationMixin.Navigate]({

            type: 'standard__webPage',

            attributes: {

                url: `${this.baseUrl}${path}`
            }
        });
    }
}