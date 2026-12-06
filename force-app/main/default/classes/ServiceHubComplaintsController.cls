public with sharing class ServiceHubComplaintsController {

    @AuraEnabled(cacheable=true)
    public static List<Case> getMyComplaints() {

        // Prevent guest users from accessing complaints
        if (UserInfo.getUserType() == 'Guest') {
            return new List<Case>();
        }

        // Retrieve the currently logged-in user
        User currentUser = [
            SELECT Id, ContactId
            FROM User
            WHERE Id = :UserInfo.getUserId()
            WITH USER_MODE
            LIMIT 1
        ];

        // Return no complaints if no Contact is associated
        if (currentUser.ContactId == null) {
            return new List<Case>();
        }

        Id customerContactId = currentUser.ContactId;

        // Retrieve only the current customer's complaints
        return [
            SELECT Id,
                   CaseNumber,
                   Subject,
                   Description,
                   Status,
                   Priority,
                   Type,
                   Reason,
                   CreatedDate,
                   LastModifiedDate
            FROM Case
            WHERE ContactId = :customerContactId
            WITH USER_MODE
            ORDER BY CreatedDate DESC
            LIMIT 2000
        ];
    }
}