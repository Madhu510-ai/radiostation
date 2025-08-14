// Main JavaScript file for Radio Station Website

// Utility functions
const RadioStation = {
    // Initialize the application
    init() {
        this.setupEventListeners();
        this.setupPlayer();
        this.setupMobileMenu();
    },

    // Setup global event listeners
    setupEventListeners() {
        // Close flash messages
        document.addEventListener('click', (e) => {
            if (e.target.matches('.flash-close')) {
                e.target.closest('.flash-message').remove();
            }
        });

        // Setup form validation
        this.setupFormValidation();
    },

    // Setup player functionality
    setupPlayer() {
        const playerModal = document.getElementById('player-modal');
        if (!playerModal) return;

        // Close modal when clicking outside
        playerModal.addEventListener('click', (e) => {
            if (e.target === playerModal) {
                this.closePlayer();
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !playerModal.classList.contains('hidden')) {
                this.closePlayer();
            }
        });
    },

    // Setup mobile menu
    setupMobileMenu() {
        const mobileMenuButton = document.querySelector('[data-mobile-menu]');
        const mobileMenu = document.getElementById('mobile-menu');

        if (!mobileMenuButton || !mobileMenu) return;

        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !mobileMenuButton.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    },

    // Setup form validation
    setupFormValidation() {
        const forms = document.querySelectorAll('form[data-validate]');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                if (!this.validateForm(form)) {
                    e.preventDefault();
                }
            });
        });
    },

    // Validate form
    validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

        inputs.forEach(input => {
            if (!input.value.trim()) {
                this.showFieldError(input, 'This field is required');
                isValid = false;
            } else {
                this.clearFieldError(input);
            }

            // Email validation
            if (input.type === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    this.showFieldError(input, 'Please enter a valid email address');
                    isValid = false;
                }
            }
        });

        return isValid;
    },

    // Show field error
    showFieldError(field, message) {
        this.clearFieldError(field);
        
        field.classList.add('border-red-500');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'text-red-600 text-sm mt-1';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    },

    // Clear field error
    clearFieldError(field) {
        field.classList.remove('border-red-500');
        const errorDiv = field.parentNode.querySelector('.text-red-600');
        if (errorDiv) {
            errorDiv.remove();
        }
    },

    // Open player modal
    openPlayer() {
        const modal = document.getElementById('player-modal');
        if (modal) {
            modal.classList.remove('hidden');
            this.loadPlayerContent();
        }
    },

    // Close player modal
    closePlayer() {
        const modal = document.getElementById('player-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    },

    // Load player content
    loadPlayerContent() {
        const playerContent = document.getElementById('player-content');
        if (!playerContent) return;

        // Fetch stream info
        fetch('/stream-info')
            .then(response => response.json())
            .then(data => {
                playerContent.innerHTML = this.createPlayerHTML(data);
            })
            .catch(error => {
                console.error('Error loading player:', error);
                playerContent.innerHTML = '<p class="text-red-600">Error loading player</p>';
            });
    },

    // Create player HTML
    createPlayerHTML(data) {
        return `
            <div class="text-center">
                <div class="mb-4">
                    <h4 class="text-lg font-semibold text-gray-900">${data.station_name}</h4>
                    <p class="text-sm text-gray-600">${data.current_show}</p>
                </div>
                <div class="mb-4">
                    <button id="playButton" class="w-16 h-16 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center mx-auto transition duration-200">
                        <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"></path>
                        </svg>
                    </button>
                </div>
                <div class="flex items-center justify-center space-x-2">
                    <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span class="text-sm text-gray-600">Live</span>
                </div>
            </div>
        `;
    },

    // Show notification
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
        
        const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
        notification.classList.add(bgColor, 'text-white');
        
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <span>${message}</span>
                <button class="ml-2 hover:opacity-75" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    },

    // Format date
    formatDate(date, format = 'short') {
        const d = new Date(date);
        
        if (format === 'short') {
            return d.toLocaleDateString();
        } else if (format === 'long') {
            return d.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } else if (format === 'relative') {
            const now = new Date();
            const diff = now - d;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            
            if (days === 0) return 'Today';
            if (days === 1) return 'Yesterday';
            if (days < 7) return `${days} days ago`;
            if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
            if (days < 365) return `${Math.floor(days / 30)} months ago`;
            return `${Math.floor(days / 365)} years ago`;
        }
        
        return d.toLocaleDateString();
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    RadioStation.init();
});

// Make RadioStation available globally
window.RadioStation = RadioStation;

// Global functions for backward compatibility
window.openPlayer = () => RadioStation.openPlayer();
window.closePlayer = () => RadioStation.closePlayer(); 