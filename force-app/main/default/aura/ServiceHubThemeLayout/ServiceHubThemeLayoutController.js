({
    navigateHome: function(component, event, helper) {
        event.preventDefault();

        var navEvent = $A.get("e.force:navigateToURL");

        navEvent.setParams({
            "url": "/ServiceHub/s/"
        });

        navEvent.fire();
    },

    navigateComplaints: function(component, event, helper) {
        event.preventDefault();

        var navEvent = $A.get("e.force:navigateToURL");

        navEvent.setParams({
            "url": "/ServiceHub/s/my-complaints"
        });

        navEvent.fire();
    },

    navigateTrackComplaint: function(component, event, helper) {
        event.preventDefault();

        var navEvent = $A.get("e.force:navigateToURL");

        navEvent.setParams({
            "url": "/ServiceHub/s/track-complaint"
        });

        navEvent.fire();
    },

    navigateFAQ: function(component, event, helper) {
        event.preventDefault();

        var navEvent = $A.get("e.force:navigateToURL");

        navEvent.setParams({
            "url": "/ServiceHub/s/faq"
        });

        navEvent.fire();
    }
})