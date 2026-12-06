import { LightningElement, api } from 'lwc';
import LOGO from '@salesforce/resourceUrl/serviceHubLogo';
import HERO_IMAGE from '@salesforce/resourceUrl/serviceHubLandingHero';
import basePath from '@salesforce/community/basePath';

export default class ServiceHubLanding extends LightningElement {

    @api heroImage;

get resolvedHeroImage() {
    return HERO_IMAGE;
}

    logoUrl = LOGO;

    loginUrl = `${basePath}/login`;

    registerUrl = `${basePath}/login/SelfRegister`;

    features = [
        {
            icon: 'utility:file',
            title: 'Easy Complaint Submission',
            description: 'Raise your concerns in a few simple steps.'
        },
        {
            icon: 'utility:search',
            title: 'Complaint Tracking',
            description: 'Stay updated on the status of your complaint anytime.'
        },
        {
            icon: 'utility:email',
            title: 'Email Notifications',
            description: 'Receive important updates about your complaints.'
        },
        {
            icon: 'utility:call',
            title: 'Dedicated Support',
            description: 'Get assistance from our support team.'
        }
    ];

    steps = [
        {
            number: '1',
            icon: 'utility:user',
            title: 'Create Account',
            description: 'Register and set up your profile.',
            connector: true
        },
        {
            number: '2',
            icon: 'utility:task',
            title: 'Submit Complaint',
            description: 'Provide the details of your issue.',
            connector: true
        },
        {
            number: '3',
            icon: 'utility:success',
            title: 'Track & Resolve',
            description: 'Monitor progress until your issue is resolved.',
            connector: false
        }
    ];

    faqs = [
        {
            question: 'How do I submit a complaint?',
            answer: 'Create an account or log in to ServiceHub. Select Submit a Complaint, provide the required details and submit your request.'
        },
        {
            question: 'How can I track my complaint?',
            answer: 'Log in and visit the Track Complaint page. Enter your complaint number to view its current status.'
        },
        {
            question: 'Will I receive complaint updates?',
            answer: 'Yes. You will receive email notifications when your complaint is submitted and when its status or priority changes.'
        },
        {
            question: 'How can I contact the support team?',
            answer: 'Log in to ServiceHub and navigate to the Contact Support page to request assistance.'
        }
    ];

    scrollToSection(event) {

        event.preventDefault();

        const sectionName = event.currentTarget
            .getAttribute('href')
            .replace('#', '');

        const section = this.template.querySelector(
            `[data-section="${sectionName}"]`
        );

        if (section) {
            section.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}