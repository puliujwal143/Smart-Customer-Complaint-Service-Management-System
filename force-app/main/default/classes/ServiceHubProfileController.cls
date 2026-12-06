public with sharing class ServiceHubProfileController {

    // Retrieve logged-in user's profile
    @AuraEnabled(cacheable=true)
    public static User getProfile() {

        validateUser();

        return [
            SELECT Id,
                   FirstName,
                   LastName,
                   Name,
                   Email,
                   Phone,
                   MobilePhone,
                   Street,
                   City,
                   State,
                   PostalCode,
                   Country,
                   CompanyName,
                   IsActive,
                   ContactId
            FROM User
            WHERE Id = :UserInfo.getUserId()
            WITH USER_MODE
            LIMIT 1
        ];
    }

    // Retrieve recent customer complaints
    @AuraEnabled(cacheable=true)
    public static List<Case> getRecentComplaints() {

        Id contactId = getCurrentContactId();

        if (contactId == null) {
            return new List<Case>();
        }

        return [
            SELECT Id,
                   CaseNumber,
                   Subject,
                   Status,
                   Priority,
                   CreatedDate
            FROM Case
            WHERE ContactId = :contactId
            WITH USER_MODE
            ORDER BY CreatedDate DESC
            LIMIT 5
        ];
    }

    // Retrieve complaint statistics
    @AuraEnabled(cacheable=true)
    public static Map<String, Integer> getComplaintStats() {

        Map<String, Integer> stats =
            new Map<String, Integer>{
                'total' => 0,
                'new' => 0,
                'inProgress' => 0,
                'resolved' => 0,
                'other' => 0
            };

        Id contactId = getCurrentContactId();

        if (contactId == null) {
            return stats;
        }

        List<AggregateResult> results = [
            SELECT Status, COUNT(Id) totalCount
            FROM Case
            WHERE ContactId = :contactId
            WITH USER_MODE
            GROUP BY Status
        ];

        for (AggregateResult result : results) {

            String status =
                (String) result.get('Status');

            Integer count =
                (Integer) result.get('totalCount');

            stats.put(
                'total',
                stats.get('total') + count
            );

            if (status == 'New') {

                stats.put(
                    'new',
                    stats.get('new') + count
                );

            } else if (
                status == 'Assigned' ||
                status == 'Working' ||
                status == 'In Progress' ||
                status == 'Waiting for Customer' ||
                status == 'Reopened'
            ) {

                stats.put(
                    'inProgress',
                    stats.get('inProgress') + count
                );

            } else if (
                status == 'Resolved' ||
                status == 'Closed'
            ) {

                stats.put(
                    'resolved',
                    stats.get('resolved') + count
                );

            } else {

                stats.put(
                    'other',
                    stats.get('other') + count
                );
            }
        }

        return stats;
    }

    // Update logged-in user's personal information
    @AuraEnabled
    public static void updateProfile(
        String firstName,
        String lastName,
        String phone,
        String mobilePhone,
        String street,
        String city,
        String state,
        String postalCode,
        String country
    ) {

        validateUser();

        if (String.isBlank(lastName)) {
            throw new AuraHandledException(
                'Last name is required.'
            );
        }

        User profile = new User(
            Id = UserInfo.getUserId(),
            FirstName = firstName,
            LastName = lastName,
            Phone = phone,
            MobilePhone = mobilePhone,
            Street = street,
            City = city,
            State = state,
            PostalCode = postalCode,
            Country = country
        );

        try {

            update as user profile;

        } catch (DmlException e) {

            throw new AuraHandledException(
                'Unable to update your profile. ' +
                'Please check your details or contact support.'
            );
        }
    }

    // Get logged-in user's associated Contact
    private static Id getCurrentContactId() {

        validateUser();

        User currentUser = [
            SELECT ContactId
            FROM User
            WHERE Id = :UserInfo.getUserId()
            WITH USER_MODE
            LIMIT 1
        ];

        return currentUser.ContactId;
    }

    // Prevent unauthenticated access
    private static void validateUser() {

        if (UserInfo.getUserType() == 'Guest') {

            throw new AuraHandledException(
                'Please sign in to access your profile.'
            );
        }
    }
}