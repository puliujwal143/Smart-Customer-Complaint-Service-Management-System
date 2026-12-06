import { LightningElement, api } from 'lwc';

export default class ServiceHubComplaintDetails extends LightningElement {

    // Input properties received from Salesforce Flow

    @api complaintNumber;
    @api subject;
    @api description;
    @api status;
    @api priority;
    @api dateSubmitted;

    // Formatted complaint number

    get formattedComplaintNumber() {
        return this.complaintNumber
            ? `#${this.complaintNumber}`
            : 'Not available';
    }

    // Formatted submission date

    get formattedDate() {

        if (!this.dateSubmitted) {
            return 'Not available';
        }

        const date = new Date(this.dateSubmitted);

        if (Number.isNaN(date.getTime())) {
            return 'Not available';
        }

        return new Intl.DateTimeFormat('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }).format(date);
    }

    // Subject fallback

    get displaySubject() {
        return this.subject || 'No subject provided';
    }

    // Description fallback

    get displayDescription() {
        return this.description || 'No description provided';
    }

    // Status fallback

    get displayStatus() {
        return this.status || 'Unknown';
    }

    // Priority fallback

    get displayPriority() {
        return this.priority || 'Not specified';
    }

    // Dynamic status badge styling

    get statusClass() {

        const status = (this.status || '')
            .trim()
            .toLowerCase();

        switch (status) {

            case 'new':
                return 'status-badge status-new';

            case 'assigned':
            case 'working':
            case 'in progress':
                return 'status-badge status-progress';

            case 'waiting for customer':
                return 'status-badge status-waiting';

            case 'resolved':
            case 'closed':
                return 'status-badge status-resolved';

            case 'reopened':
                return 'status-badge status-reopened';

            case 'escalated':
                return 'status-badge status-escalated';

            default:
                return 'status-badge status-default';
        }
    }

    // Dynamic priority badge styling

    get priorityClass() {

    const priority = (this.priority || '')
        .trim()
        .toLowerCase();

    switch (priority) {

        case 'low':
            return 'priority-badge priority-low';

        case 'medium':
            return 'priority-badge priority-medium';

        case 'high':
            return 'priority-badge priority-high';

        case 'critical':
            return 'priority-badge priority-critical';

        default:
            return 'priority-badge priority-default';
    }
}
}