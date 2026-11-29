document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }

    // Translations dictionary
    const translations = {
        uk: {
            brand_name: 'Кав\'ярня "Старий дворик"',
            nav_home: 'Головна',
            nav_about: 'Про нас',
            nav_services: 'Меню',
            nav_gallery: 'Галерея',
            nav_contacts: 'Контакти',
            hero_subtitle: 'Затишний куточок у Кременці',
            hero_title: 'Кав\'ярня "Старий дворик" у Кременці',
            hero_desc: 'Атмосферне місце в самому серці міста, де на вас чекає запашна кава, свіжа преса та приємний відпочинок.',
            btn_menu: 'Переглянути меню',
            btn_contacts: 'Знайти нас',
            features_title: 'Чому обирають нас',
            features_subtitle: 'Створено з любов\'ю для мешканців та гостей міста',
            feat_1_title: 'Чудова кава',
            feat_1_desc: 'Широкий асортимент класичних та фірмових кавових напоїв на будь-який смак.',
            feat_2_title: 'Зручне розташування',
            feat_2_desc: 'Знаходимося в самому серці Кременця, у затишному провулку Шевченка.',
            feat_3_title: 'Затишна атмосфера',
            feat_3_desc: 'Дерев\'яні столики, книжкова полиця та свіжа преса для вашого комфорту.',
            cta_title: 'Завітайте до нас на філіжанку кави',
            cta_desc: 'Ми працюємо щодня з 08:00 до 20:00. Подаруйте собі хвилину затишку!',
            cta_btn: 'Контакти та адреса',
            footer_desc: 'Затишна кав\'ярня в історичному центрі Кременця.',
            footer_hours_title: 'Графік роботи',
            footer_contacts_title: 'Контакти',
            rights: 'Усі права захищені.',
            about_page_title: 'Про наш закладу',
            about_page_subtitle: 'Дізнайтеся більше про атмосферу та історію "Старого дворика"',
            about_heading: 'Затишок у серці Кременця',
            about_p1: 'Кав\'ярня "Старий дворик" розташована в самому серці міста Кременець, у затишному провулку Шевченка. Заклад приваблює мешканців та гостей міста своєю атмосферою затишку, цікавим дизайном інтер\'єру з дерев\'яними столиками, книжковою полицею та свіжою пресою.',
            about_p2: 'Тут пропонують широкий асортимент кавових напоїв, чаю, соків, безалкогольних коктейлів та різноманітних десертів. Відвідувачі особливо цінують класичні кавові позиції, фірмові напої, а також ароматні фруктові чаї.',
            about_p3: 'Це ідеальне місце для приємного відпочинку в колі друзів, романтичної зустрічі або спокійного проведення часу за чашкою улюбленої кави та цікавою книжкою.',
            about_info_title: 'Чекаємо на вас',
            about_btn_contacts: 'Наші контакти',
            menu_page_title: 'Наше меню',
            menu_page_subtitle: 'Кавові напої, чай, соки, безалкогольні коктейлі та десерти',
            category_drinks: 'Напої',
            menu_note: 'Також у нас представлений широкий асортимент соків, безалкогольних коктейлів та свіжих десертів. Чекаємо на вас!',
            gallery_page_title: 'Фотогалерея',
            gallery_page_subtitle: 'Затишна атмосфера кав\'ярні "Старий дворик"',
            gallery_empty: 'Атмосферу нашого закладу найкраще відчути особисто, завітавши до нас у гості на провулок Шевченка у Кременці!',
            contacts_page_title: 'Контакти',
            contacts_page_subtitle: 'Зв\'яжіться з нами або завітайте у гості',
            contact_info_heading: 'Наша адреса та графік',
            contact_addr_title: 'Адреса',
            contact_phone_title: 'Телефон',
            contact_hours_title: 'Графік роботи',
            contact_hours_val: 'Понеділок - Неділя: 08:00 - 20:00',
            btn_map: 'Відкрити в Google Maps',
            btn_map_view: 'Переглянути на карті',
            map_note: 'провулок Шевченка, Кременець, Тернопільська область'
        },
        ru: {
            brand_name: 'Кофейня "Старый дворик"',
            nav_home: 'Главная',
            nav_about: 'О нас',
            nav_services: 'Меню',
            nav_gallery: 'Галерея',
            nav_contacts: 'Контакты',
            hero_subtitle: 'Уютный уголок в Кременце',
            hero_title: 'Кофейня "Старый дворик" в Кременце',
            hero_desc: 'Атмосферное место в самом сердце города, где вас ждет ароматный кофе, свежая пресса и приятный отдых.',
            btn_menu: 'Посмотреть меню',
            btn_contacts: 'Найти нас',
            features_title: 'Почему выбирают нас',
            features_subtitle: 'Создано с любовью для жителей и гостей города',
            feat_1_title: 'Отличный кофе',
            feat_1_desc: 'Широкий ассортимент классических и фирменных кофейных напитков на любой вкус.',
            feat_2_title: 'Удобное расположение',
            feat_2_desc: 'Находимся в самом сердце Кременца, в уютном переулке Шевченко.',
            feat_3_title: 'Уютная атмосфера',
            feat_3_desc: 'Деревянные столики, книжная полка и свежая пресса для вашего комфорта.',
            cta_title: 'Заходите к нам на чашечку кофе',
            cta_desc: 'Мы работаем ежедневно с 08:00 до 20:00. Подарите себе минуту уюта!',
            cta_btn: 'Контакты и адрес',
            footer_desc: 'Уютная кофейня в историческом центре Кременца.',
            footer_hours_title: 'График работы',
            footer_contacts_title: 'Контакты',
            rights: 'Все права защищены.',
            about_page_title: 'О нашем заведении',
            about_page_subtitle: 'Узнайте больше об атмосфере и истории "Старого дворика"',
            about_heading: 'Уют в сердце Кременца',
            about_p1: 'Кофейня "Старый дворик" расположена в самом сердце города Кременец, в уютном переулке Шевченко. Заведение привлекает жителей и гостей города своей атмосферой уюта, интересным дизайном интерьера с деревянными столиками, книжной полкой и свежей прессой.',
            about_p2: 'Здесь предлагают широкий ассортимент кофейных напитков, чая, соков, безалкогольных коктейлей и разнообразных десертов. Посетители особенно ценят классические кофейные позиции, фирменные напитки, а также ароматные фруктовые чаи.',
            about_p3: 'Это идеальное место для приятного отдыха в кругу друзей, романтической встречи или спокойного времяпрепровождения за чашкой любимого кофе и интересной книгой.',
            about_info_title: 'Ждем вас',
            about_btn_contacts: 'Наши контакты',
            menu_page_title: 'Наше меню',
            menu_page_subtitle: 'Кофейные напитки, чай, соки, безалкогольные коктейли и десерты',
            category_drinks: 'Напитки',
            menu_note: 'Также у нас представлен широкий ассортимент соков, безалкогольных коктейлей и свежих десертов. Ждем вас!',
            gallery_page_title: 'Фотогалерея',
            gallery_page_subtitle: 'Уютная атмосфера кофейни "Старый дворик"',
            gallery_empty: 'Атмосферу нашего заведения лучше всего ощутить лично, заглянув к нам в гости на переулок Шевченко в Кременце!',
            contacts_page_title: 'Контакты',
            contacts_page_subtitle: 'Свяжитесь с нами или загляните в гости',
            contact_info_heading: 'Наш адрес и график',
            contact_addr_title: 'Адрес',
            contact_phone_title: 'Телефон',
            contact_hours_title: 'График работы',
            contact_hours_val: 'Понедельник - Воскресенье: 08:00 - 20:00',
            btn_map: 'Открыть в Google Maps',
            btn_map_view: 'Посмотреть на карте',
            map_note: 'переулок Шевченко, Кременец, Тернопольская область'
        },
        en: {
            brand_name: 'Coffee Shop "Staryi Dvoryk"',
            nav_home: 'Home',
            nav_about: 'About',
            nav_services: 'Menu',
            nav_gallery: 'Gallery',
            nav_contacts: 'Contacts',
            hero_subtitle: 'A cozy corner in Kremenets',
            hero_title: 'Coffee Shop "Staryi Dvoryk" in Kremenets',
            hero_desc: 'An atmospheric place in the heart of the city, waiting for you with fragrant coffee, fresh press and pleasant rest.',
            btn_menu: 'View Menu',
            btn_contacts: 'Find Us',
            features_title: 'Why Choose Us',
            features_subtitle: 'Created with love for locals and guests of the city',
            feat_1_title: 'Great Coffee',
            feat_1_desc: 'A wide range of classical and signature coffee drinks for every taste.',
            feat_2_title: 'Convenient Location',
            feat_2_desc: 'Located in the heart of Kremenets, in a cozy Shevchenko lane.',
            feat_3_title: 'Cozy Atmosphere',
            feat_3_desc: 'Wooden tables, a bookshelf and fresh press for your comfort.',
            cta_title: 'Visit Us for a Cup of Coffee',
            cta_desc: 'We are open daily from 08:00 to 20:00. Give yourself a moment of coziness!',
            cta_btn: 'Contacts & Address',
            footer_desc: 'A cozy coffee shop in the historic center of Kremenets.',
            footer_hours_title: 'Working Hours',
            footer_contacts_title: 'Contacts',
            rights: 'All rights reserved.',
            about_page_title: 'About Our Place',
            about_page_subtitle: 'Learn more about the atmosphere and history of "Staryi Dvoryk"',
            about_heading: 'Coaness in the Heart of Kremenets',
            about_p1: 'Coffee shop "Staryi Dvoryk" is located in the very heart of the city of Kremenets, in a cozy Shevchenko lane. The establishment attracts residents and guests of the city with its cozy atmosphere, interesting interior design with wooden tables, a bookshelf and fresh press.',
            about_p2: 'They offer a wide range of coffee drinks, tea, juices, non-alcoholic cocktails and various desserts. Visitors especially appreciate classic coffee items, signature drinks, as well as aromatic fruit teas.',
            about_p3: 'This is an ideal place for a pleasant rest with friends, a romantic meeting or quiet time spent with a cup of your favorite coffee and an interesting book.',
            about_info_title: 'Waiting for You',
            about_btn_contacts: 'Our Contacts',
            menu_page_title: 'Our Menu',
            menu_page_subtitle: 'Coffee drinks, tea, juices, non-alcoholic cocktails and desserts',
            category_drinks: 'Drinks',
            menu_note: 'We also offer a wide selection of juices, non-alcoholic cocktails and fresh desserts. Welcome!',
            gallery_page_title: 'Photo Gallery',
            gallery_page_subtitle: 'Cozy atmosphere of coffee shop "Staryi Dvoryk"',
            gallery_empty: 'The atmosphere of our place is best felt personally by visiting us at Shevchenko lane in Kremenets!',
            contacts_page_title: 'Contacts',
            contacts_page_subtitle: 'Contact us or drop by for a visit',
            contact_info_heading: 'Our Address & Hours',
            contact_addr_title: 'Address',
            contact_phone_title: 'Phone',
            contact_hours_title: 'Working Hours',
            contact_hours_val: 'Monday - Sunday: 08:00 - 20:00',
            btn_map: 'Open in Google Maps',
            btn_map_view: 'View on Map',
            map_note: 'Shevchenko lane, Kremenets, Ternopil region'
        }
    };

    function setLanguage(lang) {
        if (!translations[lang]) return;

        localStorage.setItem('preferred_lang', lang);

        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        document.documentElement.setAttribute('lang', lang);
    }

    // Language switcher event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Init language
    const savedLang = localStorage.getItem('preferred_lang') || 'uk';
    setLanguage(savedLang);
});