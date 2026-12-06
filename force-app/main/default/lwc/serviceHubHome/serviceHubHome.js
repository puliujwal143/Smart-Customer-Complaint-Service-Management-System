import { LightningElement, wire } from 'lwc';
import getHomeData from '@salesforce/apex/ServiceHubHomeController.getHomeData';
import serviceHubLogo from '@salesforce/resourceUrl/serviceHubLogo';

export default class ServiceHubHome extends LightningElement {

    customerName = 'Customer';
    heroImage = serviceHubLogo;

    totalComplaints = 0;
    inProgressComplaints = 0;
    resolvedComplaints = 0;

    recentComplaints = [];

    isLoading = true;
    hasError = false;

    baseUrl = '/ServiceHub/s';

    // Quick Action Cards
    quickActions = [
        {
            id: 'complaints',
            title: 'My Complaints',
            description: 'View and manage complaints',
            icon: 'utility:record_lookup'
        },
        {
            id: 'track',
            title: 'Track Complaint',
            description: 'Check real-time status',
            icon: 'utility:search'
        },
        {
            id: 'faq',
            title: 'FAQ',
            description: 'Find answers to common questions',
            icon: 'utility:help'
        },
        {
            id: 'support',
            title: 'Contact Support',
            description: 'Connect with our support team',
            icon: 'utility:call'
        }
    ];

    // Retrieve Customer Dashboard Data
    @wire(getHomeData)
    wiredHomeData({ data, error }) {

        if (data) {

            this.customerName =
                data.customerName || 'Customer';

            this.totalComplaints =
                data.totalComplaints || 0;

            this.inProgressComplaints =
                data.inProgressComplaints || 0;

            this.resolvedComplaints =
                data.resolvedComplaints || 0;

            this.recentComplaints =
                (data.recentComplaints || []).map(
                    complaint => ({
                        ...complaint,

                        formattedDate:
                            this.formatDate(
                                complaint.CreatedDate
                            ),

                        statusClass:
                            this.getStatusClass(
                                complaint.Status
                            )
                    })
                );

            this.hasError = false;
            this.isLoading = false;

        } else if (error) {

            this.hasError = true;
            this.isLoading = false;

            console.error(
                'Unable to load ServiceHub dashboard',
                error
            );
        }
    }

    // Check Whether Complaints Exist
    get hasComplaints() {
        return this.recentComplaints.length > 0;
    }

    // Format Complaint Date
    formatDate(dateValue) {

        if (!dateValue) {
            return '';
        }

        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        }).format(new Date(dateValue));
    }

    // Dynamic Status Colours
    getStatusClass(status) {

        switch (status) {

            case 'In Progress':
            case 'Working':
            case 'Assigned':
                return 'status-badge status-progress';

            case 'Resolved':
            case 'Closed':
                return 'status-badge status-resolved';

            case 'New':
            case 'Reopened':
                return 'status-badge status-new';

            case 'Waiting for Customer':
                return 'status-badge status-waiting';

            default:
                return 'status-badge status-default';
        }
    }

    // Submit Complaint
    handleSubmitComplaint() {
        this.navigateTo('/submit-complaint');
    }

    // Track Complaint
    handleTrackComplaint() {
        this.navigateTo('/track-complaint');
    }

    // View All Complaints
    handleViewAll() {
        this.navigateTo('/my-complaints');
    }

    // Quick Action Navigation
    handleQuickAction(event) {

        const actionId =
            event.currentTarget.dataset.id;

        switch (actionId) {

            case 'complaints':
                this.handleViewAll();
                break;

            case 'track':
                this.handleTrackComplaint();
                break;

            case 'faq':
                this.navigateTo('/faq');
                break;

            case 'support':
                this.navigateTo('/contact-support');
                break;

            default:
                break;
        }
    }

    // Common Navigation Method
    navigateTo(path) {
        window.location.assign(
            `${this.baseUrl}${path}`
        );
    }
}