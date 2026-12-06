import { LightningElement, wire } from 'lwc';

import getMyComplaints
    from '@salesforce/apex/ServiceHubComplaintsController.getMyComplaints';

export default class ServiceHubMyComplaints extends LightningElement {

    // ==============================
    // COMPONENT PROPERTIES
    // ==============================

    complaints = [];

    searchTerm = '';
    selectedStatus = 'All';

    currentPage = 1;
    pageSize = 10;

    isLoading = true;
    hasError = false;

    showModal = false;
    selectedComplaint = null;

    modalNeedsFocus = false;
    lastFocusedButton = null;

    baseUrl = '/ServiceHub/s';


    // ==============================
    // RETRIEVE COMPLAINTS FROM APEX
    // ==============================

    @wire(getMyComplaints)
    wiredComplaints({ data, error }) {

        if (data) {

            this.complaints = data.map(complaint => ({

                ...complaint,

                formattedDate:
                    this.formatDate(complaint.CreatedDate),

                formattedUpdatedDate:
                    this.formatDate(complaint.LastModifiedDate),

                statusClass:
                    this.getStatusClass(complaint.Status),

                priorityClass:
                    this.getPriorityClass(complaint.Priority)

            }));

            this.currentPage = 1;
            this.isLoading = false;
            this.hasError = false;

        } else if (error) {

            this.complaints = [];
            this.isLoading = false;
            this.hasError = true;

            console.error('Unable to retrieve complaints', error);

        }
    }


    // ==============================
    // SUMMARY CARD COUNTS
    // ==============================

    get totalComplaints() {

        return this.complaints.length;

    }

    get newComplaints() {

        return this.complaints.filter(
            complaint => complaint.Status === 'New'
        ).length;

    }

    get inProgressComplaints() {

        return this.complaints.filter(
            complaint => this.isInProgress(complaint.Status)
        ).length;

    }

    get resolvedComplaints() {

        return this.complaints.filter(
            complaint => this.isResolved(complaint.Status)
        ).length;

    }


    // ==============================
    // STATUS GROUPING
    // ==============================

    isInProgress(status) {

        return [
            'Assigned',
            'Working',
            'In Progress'
        ].includes(status);

    }

    isResolved(status) {

        return [
            'Resolved',
            'Closed'
        ].includes(status);

    }

    matchesStatus(complaint, status) {

        if (status === 'All') {
            return true;
        }

        if (status === 'In Progress') {
            return this.isInProgress(complaint.Status);
        }

        if (status === 'Resolved') {
            return this.isResolved(complaint.Status);
        }

        return complaint.Status === status;

    }


    // ==============================
    // STATUS FILTER OPTIONS
    // ==============================

    get statusOptions() {

        const options = [
            'New',
            'In Progress',
            'Resolved',
            'Waiting for Customer',
            'Reopened'
        ];

        this.complaints.forEach(complaint => {

            const status = complaint.Status;

            if (
                status &&
                !options.includes(status) &&
                !this.isInProgress(status) &&
                !this.isResolved(status)
            ) {

                options.push(status);

            }

        });

        return options;

    }


    // ==============================
    // STATUS TABS
    // ==============================

    get statusTabs() {

        const tabs = [

            {
                value: 'All',
                label: `All (${this.totalComplaints})`
            },

            {
                value: 'New',
                label: `New (${this.newComplaints})`
            },

            {
                value: 'In Progress',
                label: `In Progress (${this.inProgressComplaints})`
            },

            {
                value: 'Resolved',
                label: `Resolved (${this.resolvedComplaints})`
            }

        ];

        return tabs.map(tab => ({

            ...tab,

            cssClass:
                this.selectedStatus === tab.value
                    ? 'status-tab active'
                    : 'status-tab'

        }));

    }


    // ==============================
    // SEARCH AND FILTER
    // ==============================

    get filteredComplaints() {

        const search = this.searchTerm
            .trim()
            .toLowerCase();

        return this.complaints.filter(complaint => {

            const caseNumber =
                (complaint.CaseNumber || '').toLowerCase();

            const subject =
                (complaint.Subject || '').toLowerCase();

            const matchesSearch =

                caseNumber.includes(search.replace(/^#/, '')) ||
                subject.includes(search);

            const matchesStatus =
                this.matchesStatus(
                    complaint,
                    this.selectedStatus
                );

            return matchesSearch && matchesStatus;

        });

    }

    handleSearch(event) {

        this.searchTerm = event.target.value;
        this.currentPage = 1;

    }

    handleStatusChange(event) {

        this.selectedStatus = event.target.value;
        this.currentPage = 1;

    }

    handleTabClick(event) {

        this.selectedStatus =
            event.currentTarget.dataset.status;

        this.currentPage = 1;

    }

    handleResetFilters() {

        this.searchTerm = '';
        this.selectedStatus = 'All';
        this.currentPage = 1;

    }


    // ==============================
    // PAGINATION
    // ==============================

    get totalPages() {

        return Math.max(

            1,

            Math.ceil(
                this.filteredComplaints.length /
                this.pageSize
            )

        );

    }

    get paginatedComplaints() {

        const start =
            (this.currentPage - 1) * this.pageSize;

        const end = start + this.pageSize;

        return this.filteredComplaints.slice(start, end);

    }

    get hasComplaints() {

        return this.filteredComplaints.length > 0;

    }

    get isFirstPage() {

        return this.currentPage <= 1;

    }

    get isLastPage() {

        return this.currentPage >= this.totalPages;

    }

    get paginationText() {

        const total = this.filteredComplaints.length;

        if (total === 0) {
            return 'Showing 0 complaints';
        }

        const start =
            (this.currentPage - 1) * this.pageSize + 1;

        const end = Math.min(
            this.currentPage * this.pageSize,
            total
        );

        return `Showing ${start}–${end} of ${total} complaints`;

    }

    handlePrevious() {

        if (!this.isFirstPage) {

            this.currentPage--;

        }

    }

    handleNext() {

        if (!this.isLastPage) {

            this.currentPage++;

        }

    }


    // ==============================
    // EMPTY STATE MESSAGE
    // ==============================

    get emptyStateMessage() {

        if (this.complaints.length === 0) {

            return 'You have not submitted any complaints yet.';

        }

        return 'No complaints match your search or selected status.';

    }


    // ==============================
    // STATUS BADGE STYLING
    // ==============================

    getStatusClass(status) {

        if (this.isInProgress(status)) {

            return 'status-badge status-progress';

        }

        if (this.isResolved(status)) {

            return 'status-badge status-resolved';

        }

        switch (status) {

            case 'New':
                return 'status-badge status-new';

            case 'Waiting for Customer':
                return 'status-badge status-waiting';

            case 'Reopened':
                return 'status-badge status-reopened';

            default:
                return 'status-badge status-default';

        }

    }


    // ==============================
    // PRIORITY BADGE STYLING
    // ==============================

    getPriorityClass(priority) {

        switch (priority) {

            case 'High':
                return 'priority-badge priority-high';

            case 'Medium':
                return 'priority-badge priority-medium';

            case 'Low':
                return 'priority-badge priority-low';

            default:
                return 'priority-badge priority-default';

        }

    }


    // ==============================
    // DATE FORMATTING
    // ==============================

    formatDate(dateValue) {

        if (!dateValue) {

            return 'Not available';

        }

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {

            return 'Not available';

        }

        return new Intl.DateTimeFormat('en-GB', {

            day: '2-digit',
            month: 'short',
            year: 'numeric'

        }).format(date);

    }


    // ==============================
    // COMPLAINT DETAILS MODAL
    // ==============================

    handleViewComplaint(event) {

        const complaintId =
            event.currentTarget.dataset.id;

        this.selectedComplaint = this.complaints.find(

            complaint => complaint.Id === complaintId

        );

        if (this.selectedComplaint) {

            this.lastFocusedButton = event.currentTarget;
            this.modalNeedsFocus = true;
            this.showModal = true;

        }

    }

    handleCloseModal() {

        this.showModal = false;
        this.selectedComplaint = null;

        if (this.lastFocusedButton) {

            this.lastFocusedButton.focus();
            this.lastFocusedButton = null;

        }

    }


    // ==============================
    // KEYBOARD ACCESSIBILITY
    // ==============================

    renderedCallback() {

        const statusSelect =
            this.template.querySelector('.filter-container select');

        if (statusSelect &&
            statusSelect.value !== this.selectedStatus) {

            statusSelect.value = this.selectedStatus;

        }

        if (this.showModal && this.modalNeedsFocus) {

            this.modalNeedsFocus = false;

            const closeButton =
                this.template.querySelector('.close-btn');

            if (closeButton) {
                closeButton.focus();
            }

        }

    }

    handleModalKeydown(event) {

        if (event.key === 'Escape') {

            event.preventDefault();
            this.handleCloseModal();

        }

        if (event.key === 'Tab') {

            const firstButton =
                this.template.querySelector('.close-btn');

            const lastButton =
                this.template.querySelector('.modal-close-btn');

            if (!firstButton || !lastButton) {
                return;
            }

            if (event.shiftKey &&
                event.target === firstButton) {

                event.preventDefault();
                lastButton.focus();

            } else if (!event.shiftKey &&
                       event.target === lastButton) {

                event.preventDefault();
                firstButton.focus();

            }

        }

    }


    // ==============================
    // PAGE NAVIGATION
    // ==============================

    handleNewComplaint() {

        window.location.assign(
            `${this.baseUrl}/submit-complaint`
        );

    }

}