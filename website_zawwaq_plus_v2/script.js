document.addEventListener("DOMContentLoaded", () => {

    // Initialize AOS (Animate on Scroll)
    AOS.init({
        duration: 800,
        once: true,
        offset: 50,
    });

    // Language Toggle
    const html = document.documentElement;
    const langToggle = document.getElementById("lang-toggle");
    const langText = document.getElementById("lang-text");
    const navLinksAr = document.getElementById("nav-links-ar");
    const navLinksEn = document.getElementById("nav-links-en");
    const translatableElements = {
        "btn-download": ["حمّل التطبيق", "Download App"],
        "hero-title": ["احجز طاولتك بسهولة مع ذوّاق بلس", "Book Your Table Easily with Dawaq Plus"],
        "hero-subtitle": ["اكتشف أفضل المطاعم والمقاهي واحجز طاولتك بضغطة واحدة. استمتع بتجربة طعام لا تُنسى مع عائلتك وأصدقائك دون انتظار أو قلق من عدم توفر الأماكن.", "Discover the best restaurants and cafes and book your table with one tap. Enjoy an unforgettable dining experience with your family and friends without waiting or worrying about availability."],
        "hero-download": ["احجز طاولتك الآن", "Book Your Table Now"],
        "feat1-title": ["حجز في ثوانٍ معدودة", "Booking in Seconds"],
        "feat1-desc": ["احجز طاولتك في أقل من دقيقة واحدة. واجهة بسيطة وسهلة الاستخدام تجعل عملية الحجز ممتعة وسريعة.", "Book your table in less than a minute. A simple and easy-to-use interface makes the booking process enjoyable and fast."],
        "feat2-title": ["عروض وخصومات مميزة", "Exclusive Offers"],
        "feat2-desc": ["استفد من العروض الحصرية والخصومات المتاحة فقط لمستخدمي ذوّاق بلس. وفّر المال واستمتع بأفضل الأطباق.", "Benefit from exclusive offers and discounts available only to Dawaq Plus users. Save money and enjoy the best dishes."],
        "feat3-title": ["تقييمات حقيقية من العملاء", "Real Customer Reviews"],
        "feat3-desc": ["اقرأ تقييمات العملاء الحقيقية واختر المطعم المناسب لك بناءً على تجارب الآخرين الموثوقة.", "Read real customer reviews and choose the right restaurant based on trusted experiences."],
        "feat4-title": ["دعم فني على مدار الساعة", "24/7 Technical Support"],
        "feat4-desc": ["فريق الدعم الفني متاح 24/7 لمساعدتك في أي استفسار أو مشكلة قد تواجهها أثناء استخدام التطبيق.", "Our technical support team is available 24/7 to assist you with any inquiry or issue you may face while using the app."],
        "stats-desc": ["يستخدمون ذوّاق بلس يومياً", "Using Dawaq Plus daily"],
        "rest1-title": ["زيادة الإيرادات", "Increased Revenue"],
        "rest2-title": ["إدارة ذكية للحجوزات", "Smart Booking Management"],
        "rest3-title": ["تحليلات مفصلة", "Detailed Analytics"],
        "rest4-title": ["تحسين التقييمات", "Improved Ratings"],
        "step1-title": ["ابحث عن المطعم المثالي", "Search for the Perfect Restaurant"],
        "step1-desc": ["استخدم محرك البحث المتطور للعثور على المطاعم والمقاهي القريبة منك. فلتر النتائج حسب نوع الطعام، السعر، التقييمات، والمسافة.", "Use the advanced search engine to find nearby restaurants and cafes. Filter results by food type, price, ratings, and distance."],
        "step2-title": ["اختر الوقت والطاولة المناسبة", "Choose the Right Time and Table"],
        "step2-desc": ["اختر التاريخ والوقت المناسب لك، وحدد عدد الأشخاص. شاهد الطاولات المتاحة واختر المكان الذي يناسبك.", "Choose the date and time that suits you, and specify the number of guests. View available tables and choose the place that suits you."],
        "step3-title": ["أكد الحجز واستمتع بوجبتك", "Confirm Your Booking and Enjoy Your Meal"],
        "step3-desc": ["أكد حجزك واحصل على رسالة تأكيد فورية. توجه إلى المطعم في الوقت المحدد واستمتع بتجربة طعام رائعة.", "Confirm your reservation and receive an instant confirmation message. Head to the restaurant at the scheduled time and enjoy a great dining experience."],
        "ready-btn": ["جاهز لتجربة حجز سهلة وسريعة؟", "Ready for an Easy and Fast Booking Experience?"],
        "contact-submit": ["أرسل الرسالة", "Send Message"],
        "contact-info-title": ["معلومات التواصل", "Contact Information"],
        "footer-desc": ["منصة حجز طاولات المطاعم والمقاهي الذكية.", "The smart table booking platform for restaurants and cafes."],
        "modal-title": ["حمّل التطبيق الآن", "Download the App Now"],
        "modal-close": ["إغلاق", "Close"],
        "faq-q1": ["هل التطبيق مجاني؟", "Is the app free?"],
        "faq-q2": ["كيف يمكنني إلغاء الحجز؟", "How can I cancel a reservation?"],
        "faq-q3": ["هل يمكنني تعديل الحجز بعد تأكيده؟", "Can I modify the reservation after it\"s confirmed?"],
        "faq-q4": ["كيف أعرف أن الحجز مؤكد؟", "How do I know the reservation is confirmed?"],
        "faq-q5": ["ماذا لو تأخرت عن موعد الحجز؟", "What if I am late for my reservation?"],
        "faq-q6": ["هل يمكنني حجز طاولة لنفس اليوم؟", "Can I book a table for the same day?"],
        "faq-q7": ["كيف يمكنني تقييم المطعم؟", "How can I review the restaurant?"],
        "faq-q8": ["ما هي طرق الدفع المتاحة؟", "What payment methods are available?"],
        "faq-q9": ["هل يمكنني الدفع في المطعم؟", "Can I pay at the restaurant?"],
        "faq-q10": ["كيف أقوم بتحديث معلومات حسابي؟", "How do I update my account information?"],
        "faq-q11": ["التطبيق لا يعمل بشكل صحيح، ماذا أفعل؟", "The app is not working correctly, what should I do?"],
        "faq-q12": ["هل يمكنني حجز طاولة لمجموعة كبيرة؟", "Can I book a table for a large group?"],
        "faq-q13": ["هل يمكنني طلب طاولة بمواصفات خاصة؟", "Can I request a table with special features?"],
        "faq-q14": ["كيف أحذف حسابي؟", "How do I delete my account?"]
    };

    let isEnglish = false;

    function updateTexts() {
        isEnglish = html.getAttribute("lang") === "en";
        langText.textContent = isEnglish ? "العربية" : "English";
        navLinksAr.style.display = isEnglish ? "none" : "flex";
        navLinksEn.style.display = isEnglish ? "flex" : "none";

        for (const [id, texts] of Object.entries(translatableElements)) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = isEnglish ? texts[1] : texts[0];
            }
        }

        document.querySelector(".faq-search input").placeholder = isEnglish ? "Search FAQ..." : "ابحث في الأسئلة الشائعة...";
    }

    langToggle.addEventListener("click", () => {
        html.setAttribute("lang", html.getAttribute("lang") === "ar" ? "en" : "ar");
        html.setAttribute("dir", html.getAttribute("dir") === "rtl" ? "ltr" : "rtl");
        updateTexts();
    });

    // Initial text update based on HTML lang attribute
    updateTexts();

    // Mobile Menu
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    function updateMobileMenu() {
        const links = isEnglish
            ? `
            <a href="#home">Home</a>
            <a href="#why">Features</a>
            <a href="#restaurants">For Restaurants</a>
            <a href="#how">How It Works</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a href="#" class="btn btn-outline">Download App</a>
            `
            : `
            <a href="#home">الرئيسية</a>
            <a href="#why">المزايا</a>
            <a href="#restaurants">للمطاعم</a>
            <a href="#how">كيف يعمل</a>
            <a href="#faq">الأسئلة</a>
            <a href="#contact">اتصل بنا</a>
            <a href="#" class="btn btn-outline">حمّل التطبيق</a>
            `;
        mobileMenu.innerHTML = links;

        // Close menu on link click
        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                menuToggle.querySelector("i").classList.remove("fa-times");
                menuToggle.querySelector("i").classList.add("fa-bars");
            });
        });
    }

    updateMobileMenu(); // Initial mobile menu setup

    langToggle.addEventListener("click", updateMobileMenu); // Update on lang change

    menuToggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
        const icon = menuToggle.querySelector("i");
        if (mobileMenu.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Navbar scroll effect
    const navbar = document.getElementById("navbar");
    const experimentalBanner = document.querySelector(".experimental-banner");
    const initialNavbarTop = navbar.offsetTop;

    window.addEventListener("scroll", () => {
        if (window.scrollY > experimentalBanner.offsetHeight) {
            navbar.classList.add("scrolled");
            navbar.style.top = "0px";
        } else {
            navbar.classList.remove("scrolled");
            navbar.style.top = `${experimentalBanner.offsetHeight}px`;
        }
    });

    // Active Nav Link Highlighting on Scroll
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a, .mobile-menu a");

    const activateNavLink = (link) => {
        navLinks.forEach(nav => nav.classList.remove("active"));
        if (link) {
            link.classList.add("active");
        }
    };

    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + navbar.offsetHeight + 50; // Offset for fixed navbar

        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop) {
                currentSectionId = section.id;
            }
        });

        const activeLink = document.querySelector(`.nav-links a[href*="${currentSectionId}"]`);
        if (activeLink) {
            activateNavLink(activeLink);
        } else {
            // Default to home if no other section is active (e.g., at the very top of the page)
            activateNavLink(document.querySelector(".nav-links a[href*=\"home\"]"));
        }
    });

    // FAQ Tabs & Toggle
    const faqTabs = document.querySelectorAll(".faq-tab");
    const faqItems = document.querySelectorAll(".faq-item");
    const faqSearchInput = document.getElementById("faq-search-input");

    function filterFaqItems(category) {
        faqItems.forEach(item => {
            const itemCategory = item.getAttribute("data-category");
            if (category === "all" || itemCategory === category) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    }

    function searchFaq() {
        const searchTerm = faqSearchInput.value.toLowerCase().trim();
        faqItems.forEach(item => {
            const question = item.querySelector("span").textContent.toLowerCase();
            const answer = item.querySelector("p").textContent.toLowerCase();
            const matches = question.includes(searchTerm) || answer.includes(searchTerm);
            if (matches || searchTerm === "") {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    }

    faqTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            faqTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            filterFaqItems(tab.getAttribute("data-tab"));
            faqSearchInput.value = ""; // Clear search on tab switch
        });
    });

    faqSearchInput.addEventListener("input", searchFaq);

    // FAQ Accordion
    document.querySelectorAll(".faq-item button").forEach(button => {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const content = button.nextElementSibling;

            // Close other open FAQ items
            document.querySelectorAll(".faq-item.active").forEach(activeItem => {
                if (activeItem !== item) {
                    activeItem.classList.remove("active");
                    activeItem.querySelector(".faq-content").style.maxHeight = null;
                }
            });

            item.classList.toggle("active");
            if (item.classList.contains("active")) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    // Modal
    const modal = document.getElementById("download-modal");
    document.querySelectorAll("#btn-download, #hero-download, #ready-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            modal.style.display = "flex";
            setTimeout(() => modal.classList.add("show"), 10);
        });
    });

    document.getElementById("modal-close").addEventListener("click", () => {
        modal.classList.remove("show");
        setTimeout(() => modal.style.display = "none", 300);
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("show");
            setTimeout(() => modal.style.display = "none", 300);
        }
    });

    // Chart Animation on Scroll
    const dashboard = document.getElementById("dashboard");

    if (dashboard) {
        const options = {
            root: null,
            rootMargin: "0px",
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const chartItems = entry.target.querySelectorAll(".chart-item");
                    chartItems.forEach(item => {
                        const percentage = item.getAttribute("data-percentage");
                        const value = item.querySelector(".chart-value");
                        
                        item.style.setProperty("--fill-width", percentage + "%");
                        value.textContent = percentage + "%";
                        
                        item.classList.add("animate");
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        observer.observe(dashboard);
    }
});


