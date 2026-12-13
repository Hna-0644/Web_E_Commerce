/**
* Template Name: NiceShop
* Template URL: https://bootstrapmade.com/niceshop-bootstrap-ecommerce-template/
* Updated: Aug 26 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*
* Modified: Removed Drift.js zoom functionality - using GLightbox for click-to-view instead
* Version: 2.0 - No Drift dependencies
*/

(function () {
    "use strict";

    /**
     * Apply .scrolled class to the body as the page is scrolled down
     */
    function toggleScrolled() {
        const selectBody = document.querySelector('body');
        const selectHeader = document.querySelector('#header');
        if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
        // Luôn thêm class scrolled nếu header có sticky-top
        if (selectHeader.classList.contains('sticky-top') || selectHeader.classList.contains('fixed-top') || selectHeader.classList.contains('scroll-up-sticky')) {
            selectBody.classList.add('scrolled');
        }
    }

    document.addEventListener('scroll', toggleScrolled);
    window.addEventListener('load', toggleScrolled);

    /**
     * Init swiper sliders
     */
    function initSwiper() {
        document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
            let config = JSON.parse(
                swiperElement.querySelector(".swiper-config").innerHTML.trim()
            );

            if (swiperElement.classList.contains("swiper-tab")) {
                initSwiperWithCustomPagination(swiperElement, config);
            } else {
                new Swiper(swiperElement, config);
            }
        });
    }

    window.addEventListener("load", initSwiper);

    /**
     * Mobile nav toggle
     */
    const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

    function mobileNavToogle() {
        document.querySelector('body').classList.toggle('mobile-nav-active');
        mobileNavToggleBtn.classList.toggle('bi-list');
        mobileNavToggleBtn.classList.toggle('bi-x');
    }
    if (mobileNavToggleBtn) {
        mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
    }

    /**
     * Hide mobile nav on same-page/hash links
     */
    document.querySelectorAll('#navmenu a').forEach(navmenu => {
        navmenu.addEventListener('click', () => {
            if (document.querySelector('.mobile-nav-active')) {
                mobileNavToogle();
            }
        });
    });

    /**
     * Toggle mobile nav dropdowns
     */
    document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
        navmenu.addEventListener('click', function (e) {
            e.preventDefault();
            this.parentNode.classList.toggle('active');
            this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
            e.stopImmediatePropagation();
        });
    });

    /**
     * Preloader
     */
    const preloader = document.querySelector('#preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.remove();
        });
    }

    /**
     * Scroll top button
     */
    let scrollTop = document.querySelector('.scroll-top');

    function toggleScrollTop() {
        if (scrollTop) {
            window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
        }
    }

    if (scrollTop) {
        scrollTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    window.addEventListener('load', toggleScrollTop);
    document.addEventListener('scroll', toggleScrollTop);

    /**
     * Animation on scroll function and init
     */
    function aosInit() {
        AOS.init({
            duration: 600,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
    window.addEventListener('load', aosInit);

    /**
     * Countdown timer
     */
    function updateCountDown(countDownItem) {
        const timeleft = new Date(countDownItem.getAttribute('data-count')).getTime() - new Date().getTime();

        const days = Math.floor(timeleft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeleft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeleft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeleft % (1000 * 60)) / 1000);

        const daysElement = countDownItem.querySelector('.count-days');
        const hoursElement = countDownItem.querySelector('.count-hours');
        const minutesElement = countDownItem.querySelector('.count-minutes');
        const secondsElement = countDownItem.querySelector('.count-seconds');

        if (daysElement) daysElement.innerHTML = days;
        if (hoursElement) hoursElement.innerHTML = hours;
        if (minutesElement) minutesElement.innerHTML = minutes;
        if (secondsElement) secondsElement.innerHTML = seconds;
    }

    document.querySelectorAll('.countdown').forEach(function (countDownItem) {
        updateCountDown(countDownItem);
        setInterval(function () {
            updateCountDown(countDownItem);
        }, 1000);
    });

    /**
     * Initiate glightbox
     */
    const glightbox = GLightbox({
        selector: '.glightbox'
    });

    /**
     * Product Image Zoom and Thumbnail Functionality
     */

    function productDetailFeatures() {
        // Check if we're on a product details page before initializing
        const mainImage = document.getElementById('main-product-image');
        if (!mainImage) {
            return; // Not on product details page, skip initialization
        }

        // Thumbnail click functionality
        function initThumbnailClick() {
            const thumbnails = document.querySelectorAll('.thumbnail-item');
            const mainImage = document.getElementById('main-product-image');

            if (!thumbnails.length || !mainImage) return;

            thumbnails.forEach(thumbnail => {
                thumbnail.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();

                    // Get image path from data attribute
                    const imageSrc = this.getAttribute('data-image');

                    // Update main image src
                    mainImage.src = imageSrc;

                    // Update active state
                    thumbnails.forEach(item => item.classList.remove('active'));
                    this.classList.add('active');
                });
            });
        }

        // Image navigation functionality (prev/next buttons)
        let navigationHandlers = { prev: null, next: null };

        function initImageNavigation() {
            const prevButton = document.querySelector('.image-nav-btn.prev-image');
            const nextButton = document.querySelector('.image-nav-btn.next-image');

            if (!prevButton || !nextButton) return;

            // Remove old event listeners if they exist
            if (navigationHandlers.prev) {
                prevButton.removeEventListener('click', navigationHandlers.prev);
            }
            if (navigationHandlers.next) {
                nextButton.removeEventListener('click', navigationHandlers.next);
            }

            // Function to get current visible thumbnails
            function getVisibleThumbnails() {
                const allThumbnails = Array.from(document.querySelectorAll('.thumbnail-item'));
                // Filter out hidden thumbnails
                return allThumbnails.filter(thumb => {
                    const style = window.getComputedStyle(thumb);
                    return style.display !== 'none' && style.visibility !== 'hidden' && thumb.offsetParent !== null;
                });
            }

            // Function to navigate to previous or next image
            function navigateImage(direction) {
                const thumbnails = getVisibleThumbnails();
                if (!thumbnails.length) return;

                // Find the currently active thumbnail
                const activeIndex = thumbnails.findIndex(thumb => thumb.classList.contains('active'));

                let newIndex;
                if (activeIndex === -1) {
                    // If no active, use first one
                    newIndex = 0;
                } else {
                    if (direction === 'prev') {
                        // Go to previous image or loop to the last one
                        newIndex = activeIndex === 0 ? thumbnails.length - 1 : activeIndex - 1;
                    } else {
                        // Go to next image or loop to the first one
                        newIndex = activeIndex === thumbnails.length - 1 ? 0 : activeIndex + 1;
                    }
                }

                // Update active state - ensure only one is active
                thumbnails.forEach(item => item.classList.remove('active'));
                thumbnails[newIndex].classList.add('active');

                // Update main image
                const imageSrc = thumbnails[newIndex].getAttribute('data-image');
                if (imageSrc) {
                    const mainImage = document.getElementById('main-product-image');
                    if (mainImage) mainImage.src = imageSrc;
                }
            }

            // Create event handlers
            navigationHandlers.prev = function (e) {
                e.preventDefault();
                e.stopPropagation();
                navigateImage('prev');
            };

            navigationHandlers.next = function (e) {
                e.preventDefault();
                e.stopPropagation();
                navigateImage('next');
            };

            // Add event listeners
            prevButton.addEventListener('click', navigationHandlers.prev);
            nextButton.addEventListener('click', navigationHandlers.next);
        }

        // Initialize all features
        initThumbnailClick();
        initImageNavigation();

        // Expose initImageNavigation for re-initialization when thumbnails change
        if (typeof window.productDetailFeatures === 'undefined') {
            window.productDetailFeatures = {};
        }
        window.productDetailFeatures.initImageNavigation = initImageNavigation;
    }

    // Only run productDetailFeatures if on a product details page
    // This prevents errors if the page doesn't have product details elements
    // Wrap in try-catch to prevent errors if Drift is referenced but not loaded
    try {
        if (document.getElementById('main-product-image') || document.querySelector('.product-details')) {
            productDetailFeatures();
        }
    } catch (error) {
        // Silently ignore errors related to removed Drift functionality
        if (error.message && error.message.includes('Drift')) {
            // Ignore Drift errors silently
        } else {
            console.warn('Product detail features initialization error:', error);
        }
    }

    /**
     * Price range slider implementation for price filtering.
     */
    function priceRangeWidget() {
        const priceRangeWidgets = document.querySelectorAll('.price-range-container');

        priceRangeWidgets.forEach(widget => {
            const minRange = widget.querySelector('.min-range');
            const maxRange = widget.querySelector('.max-range');
            const sliderProgress = widget.querySelector('.slider-progress');
            const minPriceDisplay = widget.querySelector('.current-range .min-price');
            const maxPriceDisplay = widget.querySelector('.current-range .max-price');
            const minPriceInput = widget.querySelector('.min-price-input');
            const maxPriceInput = widget.querySelector('.max-price-input');
            const form = widget.querySelector('form');

            if (!minRange || !maxRange || !sliderProgress || !minPriceDisplay || !maxPriceDisplay || !minPriceInput || !maxPriceInput) return;

            const sliderMin = Number(minRange.min) || 0;
            const sliderMax = Number(maxRange.max) || 10000000;
            const rangeSpan = Math.max(1, sliderMax - sliderMin);

            const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
            const formatVnd = (val) => `${Math.round(val).toLocaleString('vi-VN')} đ`;

            let minValue = clamp(Number(minPriceInput.value !== '' ? minPriceInput.value : minRange.value) || sliderMin, sliderMin, sliderMax);
            let maxValue = clamp(Number(maxPriceInput.value !== '' ? maxPriceInput.value : maxRange.value) || sliderMax, sliderMin, sliderMax);
            if (minValue > maxValue) {
                const tmp = minValue;
                minValue = maxValue;
                maxValue = tmp;
            }

            function renderVisuals(visualMin, visualMax) {
                const safeMin = clamp(Math.min(visualMin, visualMax), sliderMin, sliderMax);
                const safeMax = clamp(Math.max(visualMin, visualMax), sliderMin, sliderMax);

                const minPercent = ((safeMin - sliderMin) / rangeSpan) * 100;
                const maxPercent = ((safeMax - sliderMin) / rangeSpan) * 100;

                sliderProgress.style.left = `${minPercent}%`;
                sliderProgress.style.width = `${Math.max(0, maxPercent - minPercent)}%`;

                minPriceDisplay.textContent = formatVnd(safeMin);
                maxPriceDisplay.textContent = formatVnd(safeMax);

                // Đảm bảo khi 2 nút kéo sát biên phải vẫn kéo ngược nút min về được
                minRange.style.zIndex = safeMin >= sliderMax - (rangeSpan * 0.05) ? '3' : '1';
            }

            function syncAllControls() {
                minRange.value = minValue;
                maxRange.value = maxValue;
                minPriceInput.value = minValue;
                maxPriceInput.value = maxValue;
                renderVisuals(minValue, maxValue);
            }

            // Khởi tạo trạng thái ban đầu đồng nhất
            syncAllControls();

            // 1. Kéo nút trượt Tối thiểu
            minRange.addEventListener('input', function () {
                let val = Number(this.value);
                if (val > maxValue) {
                    val = maxValue;
                    this.value = val;
                }
                minValue = clamp(val, sliderMin, sliderMax);
                minPriceInput.value = minValue;
                renderVisuals(minValue, maxValue);
            });

            // 2. Kéo nút trượt Tối đa
            maxRange.addEventListener('input', function () {
                let val = Number(this.value);
                if (val < minValue) {
                    val = minValue;
                    this.value = val;
                }
                maxValue = clamp(val, sliderMin, sliderMax);
                maxPriceInput.value = maxValue;
                renderVisuals(minValue, maxValue);
            });

            // 3. Gõ trực tiếp vào ô Giá tối thiểu (cập nhật thanh trượt tức thì nhưng KHÔNG ghi đè ô đang gõ)
            minPriceInput.addEventListener('input', function () {
                const raw = this.value.trim();
                if (raw === '') {
                    minRange.value = sliderMin;
                    renderVisuals(sliderMin, maxValue);
                    return;
                }
                const parsed = Number(raw);
                if (Number.isNaN(parsed)) return;

                const clamped = clamp(parsed, sliderMin, sliderMax);
                minValue = clamped;
                minRange.value = Math.min(clamped, maxValue);
                renderVisuals(Math.min(clamped, maxValue), Math.max(clamped, maxValue));
            });

            // 4. Gõ trực tiếp vào ô Giá tối đa (cập nhật thanh trượt tức thì nhưng KHÔNG ghi đè ô đang gõ)
            maxPriceInput.addEventListener('input', function () {
                const raw = this.value.trim();
                if (raw === '') {
                    maxRange.value = sliderMax;
                    renderVisuals(minValue, sliderMax);
                    return;
                }
                const parsed = Number(raw);
                if (Number.isNaN(parsed)) return;

                const clamped = clamp(parsed, sliderMin, sliderMax);
                maxValue = clamped;
                maxRange.value = Math.max(clamped, minValue);
                renderVisuals(Math.min(minValue, clamped), Math.max(minValue, clamped));
            });

            // Chuẩn hóa giá trị 2 ô khi người dùng nhập xong (rời ô hoặc bấm Áp dụng)
            function normalizeInputs() {
                const rawMin = minPriceInput.value.trim();
                const rawMax = maxPriceInput.value.trim();

                let nextMin = rawMin === '' || Number.isNaN(Number(rawMin)) ? sliderMin : clamp(Math.round(Number(rawMin)), sliderMin, sliderMax);
                let nextMax = rawMax === '' || Number.isNaN(Number(rawMax)) ? sliderMax : clamp(Math.round(Number(rawMax)), sliderMin, sliderMax);

                if (nextMin > nextMax) {
                    const tmp = nextMin;
                    nextMin = nextMax;
                    nextMax = tmp;
                }

                minValue = nextMin;
                maxValue = nextMax;
                syncAllControls();
            }

            minPriceInput.addEventListener('change', normalizeInputs);
            minPriceInput.addEventListener('blur', normalizeInputs);
            maxPriceInput.addEventListener('change', normalizeInputs);
            maxPriceInput.addEventListener('blur', normalizeInputs);
            if (form) {
                form.addEventListener('submit', normalizeInputs);
            }
        });
    }
    priceRangeWidget();

    /**
     * Ecommerce Checkout Section
     * This script handles the functionality of both multi-step and one-page checkout processes
     */

    function initCheckout() {
        // Detect checkout type
        const isMultiStepCheckout = document.querySelector('.checkout-steps') !== null;
        const isOnePageCheckout = document.querySelector('.checkout-section') !== null;

        // Initialize common functionality
        initInputMasks();
        initPromoCode();

        // Initialize checkout type specific functionality
        if (isMultiStepCheckout) {
            initMultiStepCheckout();
        }

        if (isOnePageCheckout) {
            initOnePageCheckout();
        }

        // Initialize tooltips (works for both checkout types)
        initTooltips();
    }

    initCheckout();

    // Function to initialize multi-step checkout
    function initMultiStepCheckout() {
        // Get all checkout elements
        const checkoutSteps = document.querySelectorAll('.checkout-steps .step');
        const checkoutForms = document.querySelectorAll('.checkout-form');
        const nextButtons = document.querySelectorAll('.next-step');
        const prevButtons = document.querySelectorAll('.prev-step');
        const editButtons = document.querySelectorAll('.btn-edit');
        const paymentMethods = document.querySelectorAll('.payment-method-header');
        const summaryToggle = document.querySelector('.btn-toggle-summary');
        const orderSummaryContent = document.querySelector('.order-summary-content');

        // Step Navigation
        nextButtons.forEach(button => {
            button.addEventListener('click', function () {
                const nextStep = parseInt(this.getAttribute('data-next'));
                navigateToStep(nextStep);
            });
        });

        prevButtons.forEach(button => {
            button.addEventListener('click', function () {
                const prevStep = parseInt(this.getAttribute('data-prev'));
                navigateToStep(prevStep);
            });
        });

        editButtons.forEach(button => {
            button.addEventListener('click', function () {
                const editStep = parseInt(this.getAttribute('data-edit'));
                navigateToStep(editStep);
            });
        });

        // Payment Method Selection for multi-step checkout
        paymentMethods.forEach(header => {
            header.addEventListener('click', function () {
                // Get the radio input within this header
                const radio = this.querySelector('input[type="radio"]');
                if (radio) {
                    radio.checked = true;

                    // Update active state for all payment methods
                    const allPaymentMethods = document.querySelectorAll('.payment-method');
                    allPaymentMethods.forEach(method => {
                        method.classList.remove('active');
                    });

                    // Add active class to the parent payment method
                    this.closest('.payment-method').classList.add('active');

                    // Show/hide payment method bodies
                    const allPaymentBodies = document.querySelectorAll('.payment-method-body');
                    allPaymentBodies.forEach(body => {
                        body.classList.add('d-none');
                    });

                    const selectedBody = this.closest('.payment-method').querySelector('.payment-method-body');
                    if (selectedBody) {
                        selectedBody.classList.remove('d-none');
                    }
                }
            });
        });

        // Order Summary Toggle (Mobile)
        if (summaryToggle) {
            summaryToggle.addEventListener('click', function () {
                this.classList.toggle('collapsed');

                if (orderSummaryContent) {
                    orderSummaryContent.classList.toggle('d-none');
                }

                // Toggle icon
                const icon = this.querySelector('i');
                if (icon) {
                    if (icon.classList.contains('bi-chevron-down')) {
                        icon.classList.remove('bi-chevron-down');
                        icon.classList.add('bi-chevron-up');
                    } else {
                        icon.classList.remove('bi-chevron-up');
                        icon.classList.add('bi-chevron-down');
                    }
                }
            });
        }

        // Form Validation for multi-step checkout
        const forms = document.querySelectorAll('.checkout-form-element');
        forms.forEach(form => {
            form.addEventListener('submit', function (e) {
                e.preventDefault();

                // Basic validation
                const requiredFields = form.querySelectorAll('[required]');
                let isValid = true;

                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        isValid = false;
                        field.classList.add('is-invalid');
                    } else {
                        field.classList.remove('is-invalid');
                    }
                });

                // If it's the final form and valid, show success message
                if (isValid && form.closest('.checkout-form[data-form="4"]')) {
                    // Hide form fields
                    const formFields = form.querySelectorAll('.form-group, .review-sections, .form-check, .d-flex');
                    formFields.forEach(field => {
                        field.style.display = 'none';
                    });

                    // Show success message
                    const successMessage = form.querySelector('.success-message');
                    if (successMessage) {
                        successMessage.classList.remove('d-none');

                        // Add animation
                        successMessage.style.animation = 'fadeInUp 0.5s ease forwards';
                    }

                    // Simulate redirect after 3 seconds
                    setTimeout(() => {
                        // In a real application, this would redirect to an order confirmation page
                        console.log('Redirecting to order confirmation page...');
                    }, 3000);
                }
            });
        });

        // Function to navigate between steps
        function navigateToStep(stepNumber) {
            // Update steps
            checkoutSteps.forEach(step => {
                const stepNum = parseInt(step.getAttribute('data-step'));

                if (stepNum < stepNumber) {
                    step.classList.add('completed');
                    step.classList.remove('active');
                } else if (stepNum === stepNumber) {
                    step.classList.add('active');
                    step.classList.remove('completed');
                } else {
                    step.classList.remove('active', 'completed');
                }
            });

            // Update step connectors
            const connectors = document.querySelectorAll('.step-connector');
            connectors.forEach((connector, index) => {
                if (index + 1 < stepNumber) {
                    connector.classList.add('completed');
                    connector.classList.remove('active');
                } else if (index + 1 === stepNumber - 1) {
                    connector.classList.add('active');
                    connector.classList.remove('completed');
                } else {
                    connector.classList.remove('active', 'completed');
                }
            });

            // Show the corresponding form
            checkoutForms.forEach(form => {
                const formNum = parseInt(form.getAttribute('data-form'));

                if (formNum === stepNumber) {
                    form.classList.add('active');

                    // Scroll to top of form on mobile
                    if (window.innerWidth < 768) {
                        form.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                } else {
                    form.classList.remove('active');
                }
            });
        }
    }

    // Function to initialize one-page checkout
    function initOnePageCheckout() {
        // Payment Method Selection for one-page checkout
        const paymentOptions = document.querySelectorAll('.payment-option input[type="radio"]');

        paymentOptions.forEach(option => {
            option.addEventListener('change', function () {
                // Update active class on payment options
                document.querySelectorAll('.payment-option').forEach(opt => {
                    opt.classList.remove('active');
                });

                this.closest('.payment-option').classList.add('active');

                // Show/hide payment details
                const paymentId = this.id;
                document.querySelectorAll('.payment-details').forEach(details => {
                    details.classList.add('d-none');
                });

                document.getElementById(`${paymentId}-details`).classList.remove('d-none');
            });
        });

        // Form Validation for one-page checkout
        // REMOVED: Template's default form handler - we use custom AJAX checkout
        // Skip if form has id="checkoutForm" (our custom checkout with AJAX)
        const checkoutForm = document.querySelector('.checkout-form');
        if (checkoutForm && checkoutForm.id === 'checkoutForm') {
            console.log('Skipping template checkout form handler - using custom AJAX');
            // Do nothing - let our custom AJAX handler in Checkout.cshtml handle everything
            return;
        }
    }

    // Function to initialize input masks (common for both checkout types)
    function initInputMasks() {
        // Card number input mask (format: XXXX XXXX XXXX XXXX)
        const cardNumberInput = document.getElementById('card-number');
        if (cardNumberInput) {
            cardNumberInput.addEventListener('input', function (e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 16) value = value.slice(0, 16);

                // Add spaces after every 4 digits
                let formattedValue = '';
                for (let i = 0; i < value.length; i++) {
                    if (i > 0 && i % 4 === 0) {
                        formattedValue += ' ';
                    }
                    formattedValue += value[i];
                }

                e.target.value = formattedValue;
            });
        }

        // Expiry date input mask (format: MM/YY)
        const expiryInput = document.getElementById('expiry');
        if (expiryInput) {
            expiryInput.addEventListener('input', function (e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 4) value = value.slice(0, 4);

                // Format as MM/YY
                if (value.length > 2) {
                    value = value.slice(0, 2) + '/' + value.slice(2);
                }

                e.target.value = value;
            });
        }

        // CVV input mask (3-4 digits)
        const cvvInput = document.getElementById('cvv');
        if (cvvInput) {
            cvvInput.addEventListener('input', function (e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 4) value = value.slice(0, 4);
                e.target.value = value;
            });
        }

        // Phone number input mask
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function (e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 10) value = value.slice(0, 10);

                // Format as (XXX) XXX-XXXX
                if (value.length > 0) {
                    if (value.length <= 3) {
                        value = '(' + value;
                    } else if (value.length <= 6) {
                        value = '(' + value.slice(0, 3) + ') ' + value.slice(3);
                    } else {
                        value = '(' + value.slice(0, 3) + ') ' + value.slice(3, 6) + '-' + value.slice(6);
                    }
                }

                e.target.value = value;
            });
        }

        // ZIP code input mask (5 digits)
        const zipInput = document.getElementById('zip');
        if (zipInput) {
            zipInput.addEventListener('input', function (e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 5) value = value.slice(0, 5);
                e.target.value = value;
            });
        }
    }

    // Function to handle promo code application (common for both checkout types)
    function initPromoCode() {
        const promoInput = document.querySelector('.promo-code input');
        const promoButton = document.querySelector('.promo-code button');

        if (promoInput && promoButton) {
            promoButton.addEventListener('click', function () {
                const promoCode = promoInput.value.trim();

                if (promoCode) {
                    // Simulate promo code validation
                    // In a real application, this would make an API call to validate the code

                    // For demo purposes, let's assume "DISCOUNT20" is a valid code
                    if (promoCode.toUpperCase() === 'DISCOUNT20') {
                        // Show success state
                        promoInput.classList.add('is-valid');
                        promoInput.classList.remove('is-invalid');
                        promoButton.textContent = 'Applied';
                        promoButton.disabled = true;

                        // Update order total (in a real app, this would recalculate based on the discount)
                        const orderTotal = document.querySelector('.order-total span:last-child');
                        const btnPrice = document.querySelector('.btn-price');

                        if (orderTotal) {
                            // Apply a 20% discount
                            const currentTotal = parseFloat(orderTotal.textContent.replace('$', ''));
                            const discountedTotal = (currentTotal * 0.8).toFixed(2);
                            orderTotal.textContent = '$' + discountedTotal;

                            // Update button price if it exists
                            if (btnPrice) {
                                btnPrice.textContent = '$' + discountedTotal;
                            }

                            // Add discount line
                            const orderTotals = document.querySelector('.order-totals');
                            if (orderTotals) {
                                const discountElement = document.createElement('div');
                                discountElement.className = 'order-discount d-flex justify-content-between';
                                discountElement.innerHTML = `
                <span>Discount (20%)</span>
                <span>-$${(currentTotal * 0.2).toFixed(2)}</span>
              `;

                                // Insert before the total
                                const totalElement = document.querySelector('.order-total');
                                if (totalElement) {
                                    orderTotals.insertBefore(discountElement, totalElement);
                                }
                            }
                        }
                    } else {
                        // Show error state
                        promoInput.classList.add('is-invalid');
                        promoInput.classList.remove('is-valid');

                        // Reset after 3 seconds
                        setTimeout(() => {
                            promoInput.classList.remove('is-invalid');
                        }, 3000);
                    }
                }
            });
        }
    }

    // Function to initialize Bootstrap tooltips
    function initTooltips() {
        // Check if Bootstrap's tooltip function exists
        if (typeof bootstrap !== 'undefined' && typeof bootstrap.Tooltip !== 'undefined') {
            const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
            const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
        } else {
            // Fallback for when Bootstrap JS is not loaded
            const cvvHint = document.querySelector('.cvv-hint');
            if (cvvHint) {
                cvvHint.addEventListener('mouseenter', function () {
                    this.setAttribute('data-original-title', this.getAttribute('title'));
                    this.setAttribute('title', '');
                });

                cvvHint.addEventListener('mouseleave', function () {
                    this.setAttribute('title', this.getAttribute('data-original-title'));
                });
            }
        }
    }

    /**
     * Initiate Pure Counter
     */
    new PureCounter();

    /**
     * Frequently Asked Questions Toggle
     */
    document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle, .faq-item .faq-header').forEach((faqItem) => {
        faqItem.addEventListener('click', () => {
            faqItem.parentNode.classList.toggle('faq-active');
        });
    });
})();