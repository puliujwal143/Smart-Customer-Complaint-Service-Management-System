import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class ServiceHubFAQ extends NavigationMixin(LightningElement) {

    searchTerm = '';
    selectedCategory = 'all';
    openFAQId = null;

    // FAQ Categories
    categoryList = [
        {
            id: 'all',
            label: 'All Questions',
            icon: 'utility:apps'
        },
        {
            id: 'submission',
            label: 'Submission',
            icon: 'utility:new'
        },
        {
            id: 'tracking',
            label: 'Tracking',
            icon: 'utility:search'
        },
        {
            id: 'support',
            label: 'Support',
            icon: 'utility:call'
        }
    ];

    // FAQ Data
    faqList = [
        {
            id: '1',
            category: 'submission',
            question: 'How do I submit a complaint?',
            answer: 'Navigate to the Home page and complete the complaint submission form. Provide the required details and click Submit to register your complaint.'
        },
        {
            id: '2',
            category: 'submission',
            question: 'What information should I provide when submitting a complaint?',
            answer: 'Provide a clear subject, detailed description, complaint category, reason and appropriate priority to help our support team understand your issue.'
        },
        {
            id: '3',
            category: 'submission',
            question: 'What happens after I submit a complaint?',
            answer: 'Your complaint is registered in ServiceHub and assigned a unique complaint number. The support team can then review your complaint and update its status.'
        },
        {
            id: '4',
            category: 'tracking',
            question: 'How can I track my complaint?',
            answer: 'Navigate to the Track Complaint page, enter your unique complaint number and proceed to view the complaint details and current status.'
        },
        {
            id: '5',
            category: 'tracking',
            question: 'Where can I view my previous complaints?',
            answer: 'Select My Complaints from the navigation menu to view your previously submitted complaints and their current statuses.'
        },
        {
            id: '6',
            category: 'tracking',
            question: 'Where can I find my complaint number?',
            answer: 'You can find your unique complaint number on the My Complaints page. Use this number to track your complaint.'
        },
        {
            id: '7',
            category: 'tracking',
            question: 'What do the complaint statuses mean?',
            answer: 'New indicates that your complaint has been registered. A complaint may move through different statuses as the support team reviews, investigates and resolves your issue.'
        },
        {
            id: '8',
            category: 'tracking',
            question: 'Why am I unable to find my complaint?',
            answer: 'Ensure that you have entered the correct complaint number and are logged in with the account associated with the complaint. You can verify the number on the My Complaints page.'
        },
        {
            id: '9',
            category: 'support',
            question: 'How do I contact customer support?',
            answer: 'Visit the Contact Support page from the navigation menu to find available support options.'
        },
        {
            id: '10',
            category: 'support',
            question: 'How long does it take to resolve a complaint?',
            answer: 'Resolution time depends on the nature, complexity and priority of your complaint. You can monitor its progress using the Track Complaint page.'
        },
        {
            id: '11',
            category: 'support',
            question: 'Is my complaint information secure?',
            answer: 'ServiceHub requires users to sign in to access complaint management features. Complaint information should only be accessible to authorized users.'
        },
        {
            id: '12',
            category: 'support',
            question: 'What should I do if my issue is not resolved?',
            answer: 'Contact the support team and provide your existing complaint number along with any additional information about the unresolved issue.'
        }
    ];

    // Generate Category Styles
    get categories() {
        return this.categoryList.map(category => ({
            ...category,

            selected: category.id === this.selectedCategory,

            cssClass: category.id === this.selectedCategory
                ? 'category-card active'
                : 'category-card'
        }));
    }

    // Filter FAQs by Search and Category
    get filteredFAQs() {

        const keyword = this.searchTerm.toLowerCase().trim();

        return this.faqList
            .filter(faq => {

                const matchesCategory =
                    this.selectedCategory === 'all' ||
                    faq.category === this.selectedCategory;

                const matchesSearch =
                    faq.question.toLowerCase().includes(keyword) ||
                    faq.answer.toLowerCase().includes(keyword);

                return matchesCategory && matchesSearch;

            })
            .map(faq => ({

                ...faq,

                isOpen: faq.id === this.openFAQId,

                cssClass: faq.id === this.openFAQId
                    ? 'faq-item open'
                    : 'faq-item',

                chevron: faq.id === this.openFAQId
                    ? 'utility:chevronup'
                    : 'utility:chevrondown'

            }));
    }

    // Number of Matching Questions
    get questionCount() {
        return this.filteredFAQs.length;
    }

    // Check Whether Results Exist
    get hasResults() {
        return this.filteredFAQs.length > 0;
    }

    // Search Functionality
    handleSearch(event) {
        this.searchTerm = event.target.value;
        this.openFAQId = null;
    }

    // Category Filtering
    handleCategory(event) {

        this.selectedCategory =
            event.currentTarget.dataset.category;

        this.openFAQId = null;
    }

    // Expand and Collapse Questions
    toggleFAQ(event) {

        const faqId = event.currentTarget.dataset.id;

        this.openFAQId =
            this.openFAQId === faqId ? null : faqId;
    }

    // Reset Search and Category
    resetFilters() {
        this.searchTerm = '';
        this.selectedCategory = 'all';
        this.openFAQId = null;
    }

    // Navigate to New Contact Support Page
    navigateToSupport() {

        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',

            attributes: {
                name: 'Contact_Support_New__c'
            }
        });
    }
}