public with sharing class ServiceHubHomeController {

    public class HomeData {

        @AuraEnabled
        public String customerName { get; set; }

        @AuraEnabled
        public Integer totalComplaints { get; set; }

        @AuraEnabled
        public Integer inProgressComplaints { get; set; }

        @AuraEnabled
        public Integer resolvedComplaints { get; set; }

        @AuraEnabled
        public List<Case> recentComplaints { get; set; }
    }

    @AuraEnabled(cacheable=true)
    public static HomeData getHomeData() {

        HomeData result = new HomeData();

        result.customerName = 'Customer';
        result.totalComplaints = 0;
        result.inProgressComplaints = 0;
        result.resolvedComplaints = 0;
        result.recentComplaints = new List<Case>();

        // Prevent guest access
        if (UserInfo.getUserType() == 'Guest') {
            throw new AuraHandledException(
                'Please sign in to access your dashboard.'
            );
        }

        // Retrieve the logged-in customer
        User currentUser = [
            SELECT Id, FirstName, LastName, ContactId
            FROM User
            WHERE Id = :UserInfo.getUserId()
            WITH USER_MODE
            LIMIT 1
        ];

        String fullName =
            (currentUser.FirstName == null
                ? '' : currentUser.FirstName)
            + ' ' +
            (currentUser.LastName == null
                ? '' : currentUser.LastName);

        if (String.isNotBlank(fullName)) {
            result.customerName = fullName.trim();
        }

        // Do not retrieve cases without a linked contact
        if (currentUser.ContactId == null) {
            return result;
        }

        Id contactId = currentUser.ContactId;

        // Retrieve complaint counts grouped by status
        List<AggregateResult> statusCounts = [
            SELECT Status, COUNT(Id) complaintCount
            FROM Case
            WHERE ContactId = :contactId
            WITH USER_MODE
            GROUP BY Status
        ];

        for (AggregateResult record : statusCounts) {

            String status = (String) record.get('Status');

            Integer count =
                (Integer) record.get('complaintCount');

            result.totalComplaints += count;

            if (
                status == 'In Progress' ||
                status == 'Working' ||
                status == 'Assigned'
            ) {
                result.inProgressComplaints += count;
            }

            if (
                status == 'Resolved' ||
                status == 'Closed'
            ) {
                result.resolvedComplaints += count;
            }
        }

        // Retrieve the five most recent complaints
        result.recentComplaints = [
            SELECT Id, CaseNumber, Subject,
                   Status, Priority, CreatedDate
            FROM Case
            WHERE ContactId = :contactId
            WITH USER_MODE
            ORDER BY CreatedDate DESC
            LIMIT 5
        ];

        return result;
    }
}