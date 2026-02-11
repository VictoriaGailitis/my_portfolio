// File System Structure
const fileSystem = {
    '~': {
        type: 'dir',
        name: 'home',
        children: {
            'about.txt': {
                type: 'file',
                icon: '📄',
                content: `<div class="file-content">
<h1>👋 Обо мне</h1>
<div class="section">
<p>Привет! Я — <strong>Виктория Гайлитис</strong>.</p>
<p>Увлечена созданием элегантной архитектуры приложений и разработкой масштабируемых, безопасных и значимых продуктов, соблюдая прагматичный баланс между скоростью поставки и качеством инженерных решений.</p>
</div>
<div class="section">
<h2>🏆 Хакатоны и соревнования</h2>
<p>Победитель и призёр <strong>10+ хакатонов</strong> в составе постоянной команды. <strong>Кандидат в мастера спорта</strong> по спортивному программированию.</p>
</div>
<div class="section">
<h2>🎓 Образование и наставничество</h2>
<p>Выпускница IT-образовательных программ. Активно участвую в развитии талантов: наставник, интервьюер и лектор в различных инициативах для школьников и студентов.</p>
</div>
<div class="section">
<h2>🔬 Исследования и технологии</h2>
<p>Активно изучаю новые технологии, подкреплённые прикладными исследованиями и <a href="https://elibrary.ru/author_items.asp?authorid=1233035" target="_blank">публикациями</a>.</p>
</div>
<div class="section">
<h2>🤝 Комьюнити</h2>
<p>Регулярно участвую в IT-митапах и конференциях крупных технологических компаний, помогаю в организации технических мероприятий.</p>
</div>
</div>`
            },
            'contact.txt': {
                type: 'file',
                icon: '📄',
                content: `<div class="file-content">
<h1>📬 Контакты</h1>
<div class="section">
<ul>
<li><strong>GitHub:</strong> <a href="https://github.com/VictoriaGailitis" target="_blank">github.com/VictoriaGailitis</a></li>
<li><strong>Email:</strong> <a href="mailto:heyleadrightnow@gmail.com">heyleadrightnow@gmail.com</a></li>
<li><strong>Telegram:</strong> <a href="https://t.me/vgailitelv" target="_blank">@vgailitelv</a></li>
</ul>
</div>
</div>`
            },
            'education': {
                type: 'dir',
                icon: '🎓',
                children: {
                    'sirius-mentor-2023-2024.pdf': {
                        type: 'pdf',
                        icon: '👨‍🏫',
                        realPath: 'education/сириус лето 2023_2024 сертификат наставника (1).pdf',
                        content: `<div class="file-content">
<h1>👨‍🏫 Наставник — Сириус.Лето 2023/2024</h1>
<div class="section">
<p><strong>Программа:</strong> «Сириус.Лето: начни свой проект»</p>
<p><strong>Период:</strong> 2023/2024 учебный год</p>
<p><strong>Роль:</strong> <span class="tag winner">👨‍🏫 Наставник</span></p>
</div>
<div class="section">
<h2>Проект</h2>
<p><strong>Тема:</strong> Система-агрегатор заявок на транспортные услуги</p>
<p><strong>Заказчик:</strong> Брянский машиностроительный завод</p>
</div>
<div class="section">
<p>Сертификат подтверждает участие в качестве наставника в программе «Сириус.Лето: начни свой проект» — всероссийской программе поддержки проектной деятельности школьников.</p>
</div>
</div>`
                    },
                    'MegaSchool-ITMO-2025.pdf': {
                        type: 'pdf',
                        icon: '🏆',
                        realPath: 'education/0203.pdf',
                        content: `<div class="file-content">
<h1>🎓 МегаШкола ИТМО 2025 — 12/116 место</h1>
<div class="section">
<p><strong>Программа:</strong> МегаШкола ИТМО 2025</p>
<p><strong>Трек:</strong> Искусственный интеллект</p>
<p><strong>Результат:</strong> <span class="tag winner">🏆 12/116 место</span></p>
</div>
<div class="section">
<h2>Кейс — Multi-Agent Interview Coach</h2>
<p><strong>Задача:</strong> Создать мультиагентную систему из нескольких AI-агентов, которая проводит техническое интервью, имитируя поведение реального рекрутера, и «мыслит» перед ответом.</p>
</div>
<div class="section">
<h2>Решение</h2>
<p>Мультиагентная система для проведения технических интервью с использованием LangGraph, включающая:</p>
<ul>
<li>Агенты: Observer (анализ), Interviewer (диалог), Feedback (отчёт), Guardrails (безопасность)</li>
<li>Веб-поиск для проверки фактов (Tavily/DuckDuckGo)</li>
<li>Персистентная память на ChromaDB</li>
<li>Предотвращение дубликатов вопросов</li>
<li>Streamlit веб-интерфейс и CLI</li>
</ul>
<p>
<span class="tag">Python</span>
<span class="tag">LangGraph</span>
<span class="tag">Groq API</span>
<span class="tag">ChromaDB</span>
<span class="tag">Streamlit</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/VictoriaGailitis/multiagent-interviewer" target="_blank">🔗 GitHub репозиторий</a></p>
<p><a href="https://docs.google.com/presentation/d/1FUecyU41jpMEIvmB85N68DiJ0AmDJr2smC1p9dX8k38/edit?usp=sharing" target="_blank">🔗 Презентация</a></p>
</div>
</div>`
                    },
                    'Yandex-StudCamp-NLP.pdf': {
                        type: 'pdf',
                        icon: '🤖',
                        realPath: 'education/80a0145c-444e-45ca-9525-1360b8d8bb1d (1).pdf',
                        content: `<div class="file-content">
<h1>🤖 Студкемп Яндекс Образования — NLP</h1>
<div class="section">
<p><strong>Программа:</strong> Студкемп Яндекс Образования</p>
<p><strong>Направление:</strong> Обработка естественного языка (NLP)</p>
<p><strong>Эксперты:</strong> Яндекс, ШАД, НГУ</p>
</div>
<div class="section">
<h2>📚 Теория</h2>
<ul>
<li>Эволюция подходов: от word2vec до трансформеров</li>
<li>Архитектуры: CNN, RNN (LSTM, GRU), Transformer, BERT, GPT</li>
<li>Устойчивость к adversarial-атакам, байесовские нейросети, минимизация инвариантного риска</li>
</ul>
</div>
<div class="section">
<h2>💻 Практика</h2>
<ul>
<li>Реализация моделей с нуля (свёрточные сети для текстов)</li>
<li>Использование pre-trained моделей (BERT, GPT) для классификации и генерации</li>
<li>Оптимизация: инструкционный файнтюнинг, LoRA-адаптеры, ансамблирование</li>
<li>Работа с текстовыми и мультимодальными датасетами</li>
</ul>
</div>
<div class="section">
<h2>🎯 Итоговый проект</h2>
<p><strong>Тема:</strong> Дистилляция ризонинга в малые языковые модели</p>
<p>Исследование методов дистилляции способности к сложным рассуждениям из больших языковых моделей в малые. Генерация рассуждений LLM при решении QA-задач через API, использование их для обучения seq2seq малой модели, интеграция RAG для расширения возможностей.</p>
<p>
<span class="tag">Python</span>
<span class="tag">BERT</span>
<span class="tag">GPT</span>
<span class="tag">YandexGPT</span>
<span class="tag">LoRA</span>
<span class="tag">RAG</span>
</p>
</div>
</div>`
                    }
                }
            },
            'hackathons': {
                type: 'dir',
                icon: '🏆',
                children: {
                    'KOKOS-Hackathon.pdf': {
                        type: 'pdf',
                        icon: '🥇',
                        realPath: 'hackathons/Индивидуальный сертификат победителя KOKOS.pdf',
                        content: `<div class="file-content">
<h1>⚽ KOKOS Hackathon — 1 место</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag winner">🥇 1 место</span></p>
<p><strong>Кейс:</strong> Веб-платформа для ФК и болельщиков</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Создать полнофункциональную веб-платформу, которая объединит футбольный клуб «Кокос Групп» и болельщиков между собой.</p>
</div>
<div class="section">
<h2>Решение</h2>
<p>Единая цифровая платформа для футбольного клуба: фан-портал с виртуальной валютой «Кокосики», магазин мерча, коллекционные карточки игроков, интерактивный Telegram-бот и AI-чат для повышения вовлечённости болельщиков.</p>
<p>
<span class="tag">Python</span>
<span class="tag">TypeScript</span>
<span class="tag">React</span>
<span class="tag">FastAPI</span>
<span class="tag">Docker</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/pshsih12341/kokosHack" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'FIC-Hackathon.pdf': {
                        type: 'pdf',
                        icon: '🥈',
                        realPath: 'hackathons/ФИЦ 2 место.pdf',
                        content: `<div class="file-content">
<h1>💰 ФИЦ Хакатон — 2 место</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag silver">🥈 2 место</span></p>
<p><strong>Кейс:</strong> Учёт личных финансов</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Разработка простого и удобного приложения для учёта личных финансов. Веб-приложение должно позволять:</p>
<ul>
<li>Регистрация и авторизация пользователей</li>
<li>Добавление, редактирование и удаление записей о доходах и расходах</li>
<li>Фильтрация транзакций по дате и категории</li>
<li>Просмотр статистики и диаграмм расходов</li>
</ul>
</div>
<div class="section">
<h2>Решение — FinFairy</h2>
<p>Приложение для полного контроля расходов и доходов. Позволяет устанавливать финансовые цели, контролировать траты всей семьи, видеть статистику по картам и категориям, читать журнал по финансовой грамотности и проходить тесты.</p>
<p>
<span class="tag">React</span>
<span class="tag">Node.js</span>
<span class="tag">PostgreSQL</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/Kin1599/fizz" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'Traektoria-Budushego.pdf': {
                        type: 'pdf',
                        icon: '🥇',
                        realPath: 'hackathons/Гайлитис Виктория Сергеевна Диплом победитель Python (2).pdf',
                        content: `<div class="file-content">
<h1>🐍 Олимпиада «Траектория Будущего» — 1 место</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag winner">🥇 1 место</span></p>
<p><strong>Трек:</strong> Python</p>
</div>
<div class="section">
<p>Диплом победителя олимпиады «Траектория Будущего» в треке программирования на Python.</p>
</div>
</div>`
                    },
                    'MORE-Tech-VTB-2025.pdf': {
                        type: 'pdf',
                        icon: '🥇',
                        realPath: 'hackathons/MORE.Tech от ВТБ Certificate_2025-10-02_11_52_25.416Z (1).pdf',
                        content: `<div class="file-content">
<h1>🤖 VTB MORE.Tech 2025 — 1 место</h1>
<div class="section">
<p><strong>Организатор:</strong> ВТБ</p>
<p><strong>Результат:</strong> <span class="tag winner">🥇 1 место</span></p>
<p><strong>Кейс:</strong> AI HR</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Реализовать HR-аватара с функционалом:</p>
<ul>
<li>Анализ резюме и отбор кандидатов</li>
<li>Проведение интервью с адаптацией вопросов</li>
<li>Количественная оценка соответствия кандидата</li>
<li>Генерация обоснованных решений</li>
</ul>
</div>
<div class="section">
<h2>Решение</h2>
<p>AI-платформа для рекрутинга с анимированным аватаром-интервьюером, live coding, отслеживанием лица и глаз, кастомизируемыми ML-моделями и анализом схожести резюме для автоматизации скрининга кандидатов.</p>
<p>
<span class="tag">Python</span>
<span class="tag">FastAPI</span>
<span class="tag">React</span>
<span class="tag">LangChain</span>
<span class="tag">Docker</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/Kin1599/more-tech-ai-hr" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'VTB-API-Hackathon-2024.pdf': {
                        type: 'pdf',
                        icon: '🥇',
                        realPath: 'hackathons/VTB API hackathon 2024 сертификат (1).pdf',
                        content: `<div class="file-content">
<h1>💳 VTB API Hackathon 2024 — 1 место</h1>
<div class="section">
<p><strong>Организатор:</strong> ВТБ</p>
<p><strong>Результат:</strong> <span class="tag winner">🥇 1 место</span></p>
<p><strong>Кейс:</strong> Open API</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Создать прототип приложения, позволяющего пользователям получать доступ к услугам или данным банка через открытые API.</p>
</div>
<div class="section">
<h2>Решение — SubMaster</h2>
<p>Приложение для управления подписками на базе Open Banking:</p>
<ul>
<li>Автоматическое обнаружение подписок</li>
<li>Обработка платежей для международных сервисов</li>
<li>Платёжный календарь</li>
<li>Админ-панель</li>
<li>Интегрированный AI-ассистент</li>
</ul>
<p>
<span class="tag">Python</span>
<span class="tag">FastAPI</span>
<span class="tag">React</span>
<span class="tag">PostgreSQL</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/VictoriaGailitis/SubMaster" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    '24-hours-T-Bank.pdf': {
                        type: 'pdf',
                        icon: '👤',
                        realPath: 'hackathons/24 часа в Т-Банке (1).pdf',
                        content: `<div class="file-content">
<h1>🏦 24 часа в Т-Банке — Участник</h1>
<div class="section">
<p><strong>Организатор:</strong> Т-Банк (Тинькофф)</p>
<p><strong>Формат:</strong> 24-часовой хакатон</p>
<p><strong>Результат:</strong> <span class="tag">👤 Участник</span></p>
<p><strong>Кейс:</strong> Сервис расчёта кэшбека</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Разработать решение для точного расчёта бюджета партнёра для предстоящей акции. Прогнозирование ключевых показателей:</p>
<ul>
<li><strong>GMV</strong> (Gross Merchandise Value) — общая сумма покупок клиентов</li>
<li><strong>Количество совершённых покупок</strong></li>
<li><strong>Общая сумма кэшбека</strong> за покупки</li>
</ul>
<p>Решение должно учитывать факторы поведения клиентов и эффективности акций. Точность прогноза критична для планирования акций с партнёрами.</p>
<p>
<span class="tag">React</span>
<span class="tag">TypeScript</span>
<span class="tag">Python</span>
<span class="tag">ML</span>
<span class="tag">PostgreSQL</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/VictoriaGailitis/t-hack" target="_blank">🔗 GitHub репозиторий</a></p>
<p><a href="https://drive.google.com/file/d/1whNXJ-wRvIY57mFfmMqS-mb7VGtDH2Tz/view?usp=sharing" target="_blank">🔗 Презентация и демо</a></p>
</div>
</div>`
                    },
                    'T1-Moscow-2024.pdf': {
                        type: 'pdf',
                        icon: '🥉',
                        realPath: 'hackathons/T1 Москва 2024.pdf',
                        content: `<div class="file-content">
<h1>🏙️ T1 Москва 2024 — 3 место</h1>
<div class="section">
<p><strong>Организатор:</strong> T1</p>
<p><strong>Результат:</strong> <span class="tag bronze">🥉 3 место</span></p>
<p><strong>Кейс:</strong> Окно знаний: цифровой ассистент базы знаний</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Создать платформу для разработки окон взаимодействия с ассистентом, интегрируя собственные базы знаний.</p>
</div>
<div class="section">
<h2>Решение — Forager</h2>
<p>Защищённый no-code конструктор для создания кастомных AI-ассистентов с поддержкой:</p>
<ul>
<li>Мультиформатные базы знаний</li>
<li>Интеграция моделей HuggingFace</li>
<li>Кастомные роли ботов</li>
<li>Интеграция через API или веб-виджеты</li>
</ul>
<p>
<span class="tag">Python</span>
<span class="tag">React</span>
<span class="tag">HuggingFace</span>
<span class="tag">Docker</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/Kin1599/impulse" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'TenderHack-2025.jpeg': {
                        type: 'image',
                        icon: '🥉',
                        realPath: 'hackathons/TenderHack 2025 (1).jpeg',
                        content: `<div class="file-content">
<h1>📋 TenderHack 2025 — 3 место</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag bronze">🥉 3 место</span></p>
<p><strong>Кейс:</strong> AI Tender Assistant</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Создать чат-ассистента для портала поставщиков для анализа поисковых запросов пользователей.</p>
</div>
<div class="section">
<h2>Решение</h2>
<p>Чат-ассистент для портала поставщиков с функционалом:</p>
<ul>
<li>Разделение ролей администратора и пользователя</li>
<li>Поддержка локальных ML-моделей</li>
<li>Голосовой ввод и вложения</li>
<li>Режим рассуждений для гибких ответов</li>
<li>Иерархическая классификация запросов</li>
<li>Аналитическая песочница для A/B тестов</li>
</ul>
<p>
<span class="tag">Python</span>
<span class="tag">FastAPI</span>
<span class="tag">React</span>
<span class="tag">ML</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/Kin1599/TenderHack2025" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'BIV-Hack-Challenge.pdf': {
                        type: 'pdf',
                        icon: '🥉',
                        realPath: 'hackathons/BIV Hack Challenge сертификат (2).pdf',
                        content: `<div class="file-content">
<h1>🛡️ BIV Hack Challenge — 3 место</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag bronze">🥉 3 место</span></p>
<p><strong>Кейс:</strong> Конфигуратор страхового продукта</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Придумать способ задания и хранения параметров и связей для гибкой настройки страхового продукта, а также концепт пользовательского интерфейса.</p>
</div>
<div class="section">
<h2>Решение — inSURE</h2>
<p>Конфигуратор страхового продукта в виде веб-приложения с гибкой настройкой свойств и разрезов, системой авторизации, гибкой настройкой групп пользователей с различными правами, фильтрацией и поиском страховых продуктов, REST API для получения информации о страховом продукте.</p>
<p>
<span class="tag">Python</span>
<span class="tag">Django</span>
<span class="tag">Django REST Framework</span>
<span class="tag">PostgreSQL</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/VictoriaGailitis/inSURE" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'Yandex-Cup-2023.pdf': {
                        type: 'pdf',
                        icon: '👤',
                        realPath: 'hackathons/yandex-certificate.pdf',
                        content: `<div class="file-content">
<h1>🔴 Yandex Cup 2023</h1>
<div class="section">
<p><strong>Организатор:</strong> Яндекс</p>
<p><strong>Результат:</strong> <span class="tag">👤 Участник</span></p>
<p><strong>Трек:</strong> Бэкенд</p>
</div>
<div class="section">
<p>Сертификат участника Yandex Cup 2023 в треке Backend-разработки.</p>
</div>
</div>`
                    },
                    'IT-Startup-Fall-2023.pdf': {
                        type: 'pdf',
                        icon: '🏆',
                        realPath: 'hackathons/diplom_konkurs_IT_startap_Gaylitis.pdf',
                        content: `<div class="file-content">
<h1>🚀 IT-стартап Осень 2023 — Спец. номинация</h1>
<div class="section">
<p><strong>Конкурс:</strong> Конкурс бизнес-идей «IT-стартап»</p>
<p><strong>Результат:</strong> <span class="tag winner">🏆 Победа в спец. номинации</span></p>
<p><strong>Номинация:</strong> «За чёткое представление о воплощении идеи»</p>
</div>
<div class="section">
<h2>Решение</h2>
<p>Справочник интересных мест г. Брянска — веб-приложение и телеграм-бот для знакомства с достопримечательностями города.</p>
</div>
<div class="section">
<p><a href="https://docs.google.com/presentation/d/1TUZ8HAwGG_w3jntywIU8WfyfrXiA_z1KuYh9GrE5lfg/edit?usp=sharing" target="_blank">🔗 Презентация</a></p>
</div>
</div>`
                    },
                    'IT-Startup-Spring-2024.pdf': {
                        type: 'pdf',
                        icon: '🥈',
                        realPath: 'hackathons/diplom_konkurs_Studencheskiy_IT_startapGaylitis.pdf',
                        content: `<div class="file-content">
<h1>🚀 IT-стартап Весна 2024 — 2 место</h1>
<div class="section">
<p><strong>Конкурс:</strong> Конкурс бизнес-идей «IT-стартап»</p>
<p><strong>Результат:</strong> <span class="tag silver">🥈 2 место</span></p>
</div>
<div class="section">
<h2>Решение — АнтИИ</h2>
<p>Сервис для предприятий, бизнеса и учебных заведений для защиты контента от ИИ:</p>
<ul>
<li>Защита контента от попадания в выборку для обучения моделей</li>
<li>Распознавание контента, сгенерированного ИИ</li>
<li>Система подписки на модули или блоки модулей</li>
</ul>
</div>
<div class="section">
<p><a href="https://docs.google.com/presentation/d/1CZ635RtvuPZlc_k9-ZG9t7q55ldQ7_SCin3SLAjKY2Q/edit?usp=sharing" target="_blank">🔗 Презентация</a></p>
</div>
</div>`
                    },
                    'CodeRocks-2024.pdf': {
                        type: 'pdf',
                        icon: '🏆',
                        realPath: 'hackathons/студентычатбот (1).pdf',
                        content: `<div class="file-content">
<h1>🤖 CodeRocks 2024 — Спец. номинация</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag winner">🏆 Победа в спец. номинации</span></p>
<p><strong>Номинация:</strong> «Лучшая презентация»</p>
<p><strong>Трек:</strong> Телеграм-бот агрегатор знаний</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Разработать телеграм-бот — агрегатор знаний о процессах машиностроительного производства.</p>
</div>
<div class="section">
<h2>Решение — stackUnderflowBot</h2>
<p>База знаний для сотрудников предприятия в формате вопрос-ответ, реализованная в виде телеграм-бота с интеграцией ChatGPT, модерацией контента и системой рассылок.</p>
<p>
<span class="tag">Python</span>
<span class="tag">Telegram Bot API</span>
<span class="tag">ChatGPT</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/VictoriaGailitis/stackUnderflowBot" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'Ozon-E-Cup-2024.pdf': {
                        type: 'pdf',
                        icon: '👤',
                        realPath: 'hackathons/Участник Матчинг.pdf',
                        content: `<div class="file-content">
<h1>🛒 Ozon E-Cup 2024</h1>
<div class="section">
<p><strong>Организатор:</strong> Ozon</p>
<p><strong>Результат:</strong> <span class="tag">👤 Участник</span></p>
<p><strong>Трек:</strong> Матчинг товаров</p>
</div>
<div class="section">
<p>Сертификат участника Ozon E-Cup 2024 в треке «Матчинг товаров».</p>
</div>
</div>`
                    },
                    'AgroCode-Hack-2024.jpg': {
                        type: 'image',
                        icon: '👤',
                        realPath: 'hackathons/MISIS (1).jpg',
                        content: `<div class="file-content">
<h1>🐄 AgroCode Hack Genetics'24</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag">👤 Участник</span></p>
<p><strong>Кейс:</strong> Тиндер для коров</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Разработать веб/мобильное приложение для поиска партнёра для скрещивания крупного рогатого скота по заданным параметрам.</p>
</div>
<div class="section">
<h2>Решение — CowTinder</h2>
<p>Алгоритм оценки совместимости коров: сначала оцениваем совместимость по фенотипу, затем анализируем генотипы и вычисляем вероятность передачи мутаций и их эффект на признаки потомства.</p>
<p>
<span class="tag">Python</span>
<span class="tag">Jupyter</span>
<span class="tag">FastAPI</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/pshsih12341/CowTinder" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'Social-Entrepreneurship.jpg': {
                        type: 'image',
                        icon: '🥉',
                        realPath: 'hackathons/Плеханова диплом.jpg',
                        content: `<div class="file-content">
<h1>🏛️ Социальное предпринимательство — 3 место</h1>
<div class="section">
<p><strong>Конкурс:</strong> Социальное предпринимательство в регионе: проблемы и перспективы</p>
<p><strong>Организатор:</strong> РЭУ им. Плеханова</p>
<p><strong>Результат:</strong> <span class="tag bronze">🥉 3 место</span></p>
<p><strong>Кейс:</strong> Туристическая привлекательность города</p>
</div>
<div class="section">
<p><a href="https://docs.google.com/presentation/d/1qK2wQzYVnE1IDu-9tXlWOunqnPI7WOPBo-wjbiy8ziU/edit?usp=sharing" target="_blank">🔗 Презентация</a></p>
</div>
</div>`
                    },
                    'Securit-Cup-2023.jpg': {
                        type: 'image',
                        icon: '🏆',
                        realPath: 'hackathons/Certificate_2023-10-20_14_26_06.973Z (4).jpg',
                        content: `<div class="file-content">
<h1>🎮 Secur'IT Cup'23 — Спец. номинация</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag winner">🏆 Победитель спец. номинации</span></p>
<p><strong>Номинация:</strong> «Самая оригинальная идея»</p>
<p><strong>Трек:</strong> Gaming культура</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Разработать проект, влияющий на развитие Gaming культуры.</p>
</div>
<div class="section">
<h2>Решение — SaveTheGame</h2>
<p>Сервис сохранения видеоигрового наследия. Единая платформа, которая позволяет:</p>
<ul>
<li>Создавать резервные копии DRM-FREE видеоигр в облаке</li>
<li>Делиться копиями недоступных для покупки игр (с разрешения правообладателя)</li>
<li>Получить инструкции по снятию образа с физической копии</li>
<li>Найти фонды по сохранению видеоигрового наследия</li>
<li>Создавать «игровой дневник» с видео, скриншотами и статистикой</li>
</ul>
</div>
<div class="section">
<p><a href="https://docs.google.com/presentation/d/1xB6y3BENx4zVXnyKT4-pS30sg-drVgrJ/edit?usp=sharing" target="_blank">🔗 Презентация</a></p>
</div>
</div>`
                    },
                    'Pushkeen-Hackathon.pdf': {
                        type: 'pdf',
                        icon: '🥈',
                        realPath: 'hackathons/Gai_774_litis_Viktoria.pdf',
                        content: `<div class="file-content">
<h1>🏛️ Хакатон Pushkeen — 2 место</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag silver">🥈 2 место</span></p>
<p><strong>Цель:</strong> Разработка концепции и прототипа цифрового продукта для Музея-усадьбы «Суйда»</p>
</div>
<div class="section">
<h2>Решение — SuidaQuest</h2>
<p>Веб-приложение с интерактивными квестами и тестами, посвящёнными музею-усадьбе Суйда. Позволяет посетителям в игровой форме изучать историю и экспонаты музея.</p>
<p>
<span class="tag">JavaScript</span>
<span class="tag">HTML</span>
<span class="tag">CSS</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/VictoriaGailitis/suidaQuestMain" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'Bryansk-Championship-2024.jpg': {
                        type: 'image',
                        icon: '👤',
                        realPath: 'hackathons/ГайлитисВС-02 (2).jpg',
                        content: `<div class="file-content">
<h1>💻 Чемпионат Брянской области 2024</h1>
<div class="section">
<p><strong>Соревнование:</strong> Чемпионат по спортивному программированию</p>
<p><strong>Результат:</strong> <span class="tag">👤 Участник</span></p>
<p><strong>Дисциплина:</strong> Алгоритмическое программирование</p>
<p><strong>Год:</strong> 2024</p>
</div>
<div class="section">
<p>Сертификат участника чемпионата Брянской области по спортивному программированию.</p>
</div>
</div>`
                    },
                    'IT-Startup-Spring-2023.jpg': {
                        type: 'image',
                        icon: '🏆',
                        realPath: 'hackathons/t9pAotnE_-U.jpg',
                        content: `<div class="file-content">
<h1>🚀 IT-стартап Весна 2023 — Спец. номинация</h1>
<div class="section">
<p><strong>Конкурс:</strong> Конкурс бизнес-идей «IT-стартап»</p>
<p><strong>Результат:</strong> <span class="tag winner">🏆 Победа в спец. номинации</span></p>
<p><strong>Номинация:</strong> «За чёткое представление о воплощении идеи»</p>
</div>
<div class="section">
<h2>Решение</h2>
<p>Телеграм-бот для получения всех уведомлений, связанных с учёбой, в одном месте: письма от преподавателей, напоминания о занятиях на различных платформах и т.д.</p>
</div>
</div>`
                    },
                    'CodeRocks-2023.jpg': {
                        type: 'image',
                        icon: '🏆',
                        realPath: 'hackathons/TfoPWuH1v9g.jpg',
                        content: `<div class="file-content">
<h1>🍕 CodeRocks 2023 — Спец. номинация</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag winner">🏆 Победа в спец. номинации</span></p>
<p><strong>Номинация:</strong> «Ждём релиз»</p>
<p><strong>Трек:</strong> Телеграм-бот для онбординга</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Разработать чат-бот для Telegram, который позволит в автоматическом режиме проводить onboarding новых сотрудников в компанию.</p>
</div>
<div class="section">
<h2>Решение — dodoPizzaBot</h2>
<p>Телеграм-бот + админ-панель для онбординга и обучения новых сотрудников сети пиццерий Додо Пицца.</p>
<p>
<span class="tag">Python</span>
<span class="tag">Flask</span>
<span class="tag">Telegram Bot API</span>
<span class="tag">SQLite</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/VictoriaGailitis/dodoPizzaBot" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    '2GIS-Hackathon.png': {
                        type: 'image',
                        icon: '🥈',
                        realPath: 'hackathons/Сертификат_А4.png',
                        content: `<div class="file-content">
<h1>🗺️ 2ГИС Хакатон — 2 место</h1>
<div class="section">
<p><strong>Результат:</strong> <span class="tag silver">🥈 2 место</span></p>
<p><strong>Проект:</strong> Инклюзивная и адаптивная городская навигация</p>
</div>
<div class="section">
<h2>Описание решения</h2>
<p>Адаптивный сервис маршрутизации с использованием API 2ГИС и данных о дорожном движении. Разговорный чат-бот для построения персонализированных доступных маршрутов с фильтрами: зелёные зоны, доступность для колясок, учёт особенностей нейроотличных пользователей.</p>
<p>
<span class="tag">React</span>
<span class="tag">FastAPI</span>
<span class="tag">PostgreSQL</span>
<span class="tag">LangChain</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/pshsih12341/2gisHack" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'VTB-API-Hackathon-2025.pdf': {
                        type: 'pdf',
                        icon: '🏅',
                        realPath: 'hackathons/Полуфиналист,_Мультибанк_единый_интерфейс_финанского_сервиса_Виктория.pdf',
                        content: `<div class="file-content">
<h1>🏦 VTB API Hackathon 2025 — Полуфинал</h1>
<div class="section">
<p><strong>Организатор:</strong> ВТБ</p>
<p><strong>Результат:</strong> <span class="tag">🏅 Полуфиналист</span></p>
<p><strong>Кейс:</strong> Мультибанк: единый интерфейс финансового сервиса</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Создать мультибанковское финансовое приложение, использующее открытые банковские API.</p>
</div>
<div class="section">
<h2>Решение — Поток + Делим</h2>
<p>Удобное мультибанкинг-приложение для отслеживания и эффективного использования финансов:</p>
<ul>
<li>Отслеживание всех финансов в одном приложении</li>
<li>Аналитика трат на понятных графиках</li>
<li>Деление платежей с друзьями в пару кликов</li>
<li>Совместные и накопительные кошельки</li>
<li>ИИ-ассистент для персонализированных отчётов</li>
<li>Рекомендации по оптимизации расходов</li>
</ul>
</div>
<div class="section">
<p><a href="https://drive.google.com/file/d/1q-NruKYA-Y99xN0uZCVaVPcccxf4nuOe/view?usp=sharing" target="_blank">🔗 Презентация</a></p>
</div>
</div>`
                    },
                    'Sports-Programming-2024.jpg': {
                        type: 'image',
                        icon: '🥈',
                        realPath: 'hackathons/спортивное программирование (3).jpg',
                        content: `<div class="file-content">
<h1>🏅 Всероссийские соревнования по спортивному программированию — 2 место</h1>
<div class="section">
<p><strong>Соревнование:</strong> Всероссийские соревнования по спортивному программированию</p>
<p><strong>Дисциплина:</strong> Программирование продуктовое</p>
<p><strong>Результат:</strong> <span class="tag silver">🥈 2 место</span></p>
<p><strong>Разряд:</strong> <span class="tag winner">🏅 КМС по спортивному программированию</span></p>
</div>
<div class="section">
<h2>Кейс</h2>
<p>Разработка цифровой мобильной и веб-платформы для автотуристов.</p>
<h2>Задача</h2>
<p>Создать цифровую платформу-агрегатор информации и услуг для автотуристов: планирование маршрутов, организация туров, оплата услуг со скидками.</p>
</div>
<div class="section">
<h2>Решение — ComPass</h2>
<p>Удобная и эффективная платформа с элементами искусственного интеллекта, позволяющая автотуристам оперативно управлять организационно-информационными аспектами путешествия.</p>
<p>
<span class="tag">Python</span>
<span class="tag">React</span>
<span class="tag">AI/ML</span>
</p>
</div>
<div class="section">
<p><a href="https://github.com/VictoriaGailitis/comPass" target="_blank">🔗 GitHub репозиторий</a></p>
</div>
</div>`
                    },
                    'LCT-2025.pdf': {
                        type: 'pdf',
                        icon: '👤',
                        realPath: 'hackathons/lct.pdf',
                        content: `<div class="file-content">
<h1>🎮 Лидеры цифровой трансформации 2025 — Участник</h1>
<div class="section">
<p><strong>Хакатон:</strong> Лидеры цифровой трансформации 2025</p>
<p><strong>Результат:</strong> <span class="tag">👤 Участник</span></p>
<p><strong>Кейс:</strong> Мотивационный игрофицированный модуль для ОЭЗ Алабуга</p>
</div>
<div class="section">
<h2>Задача</h2>
<p>Разработать игровой мотивационный модуль для кадровых сервисов ОЭЗ Алабуга:</p>
<ul>
<li>Воронка развития кандидата и сотрудника</li>
<li>Объединение офлайн- и онлайн-заданий</li>
<li>Долгосрочная система мотивации с увлекательным лором</li>
<li>Обмен баллов на призы от компании</li>
<li>Масштабируемость под форумы, онлайн-кампании, внутренние активности</li>
<li>Административная панель и API для интеграции в HR-платформу</li>
</ul>
</div>
<div class="section">
<h2>Решение — Alabuga Valley</h2>
<p>«Долина Алабуга» — игра в Telegram Mini App для упрощения HR-процессов в ОЭЗ Алабуга. Включает административную панель на Django для полной кастомизации игрового контента и настройки зависимостей начисляемых величин HR-специалистами.</p>
<p>
<span class="tag">Python</span>
<span class="tag">Django</span>
<span class="tag">Telegram Mini App</span>
<span class="tag">PostgreSQL</span>
</p>
</div>
<div class="section">
<p><a href="https://sourcecraft.dev/misisxmisis/lct-alabuga" target="_blank">🔗 Репозиторий</a></p>
<p><a href="https://docs.google.com/presentation/d/1yCv8ot1ZdHzwu9pw49BI_qs9z85YfCK6E_ZQ8UVqUEI/edit?usp=sharing" target="_blank">🔗 Презентация</a></p>
</div>
</div>`
                    }
                }
            }
        }
    }
};

// State
let currentPath = '~';
let viewingFile = null;

// DOM Elements
const output = document.getElementById('output');
const terminal = document.getElementById('terminal');
const pathDisplay = document.getElementById('current-path');

// Initialize
function init() {
    renderView();
}

// Get current directory object
function getCurrentDir() {
    if (currentPath === '~') {
        return fileSystem['~'];
    }
    
    const parts = currentPath.replace('~/', '').split('/');
    let dir = fileSystem['~'];
    
    for (const part of parts) {
        if (part && dir.children && dir.children[part]) {
            dir = dir.children[part];
        }
    }
    
    return dir;
}

// Render current view
function renderView() {
    output.innerHTML = '';
    
    // Header with ASCII art
    const header = document.createElement('div');
    header.className = 'header-section';
    header.innerHTML = `
<pre class="ascii-art">
    ____             __  ____      ___     
   / __ \\____  _____/ /_/ __/___  / (_)___ 
  / /_/ / __ \\/ ___/ __/ /_/ __ \\/ / / __ \\
 / ____/ /_/ / /  / /_/ __/ /_/ / / / /_/ /
/_/    \\____/_/   \\__/_/  \\____/_/_/\\____/ 
</pre>
<p class="welcome-text">Виктория Гайлитис — портфолио IT специалиста</p>
`;
    output.appendChild(header);
    
    // Breadcrumb navigation
    renderBreadcrumb();
    
    // Content
    if (viewingFile) {
        renderFileContent();
    } else {
        renderDirectory();
    }
    
    updatePathDisplay();
}

// Render breadcrumb
function renderBreadcrumb() {
    const breadcrumb = document.createElement('div');
    breadcrumb.className = 'breadcrumb';
    
    const parts = currentPath.split('/');
    let builtPath = '';
    
    parts.forEach((part, index) => {
        if (index > 0) {
            const separator = document.createElement('span');
            separator.className = 'breadcrumb-separator';
            separator.textContent = ' / ';
            breadcrumb.appendChild(separator);
        }
        
        const item = document.createElement('span');
        item.className = 'breadcrumb-item';
        item.textContent = part === '~' ? '~' : part;
        
        // Build path up to this point
        builtPath = index === 0 ? part : builtPath + '/' + part;
        const pathForClick = builtPath;
        
        item.addEventListener('click', () => {
            currentPath = pathForClick;
            viewingFile = null;
            renderView();
        });
        
        breadcrumb.appendChild(item);
    });
    
    // If viewing a file, add file name
    if (viewingFile) {
        const separator = document.createElement('span');
        separator.className = 'breadcrumb-separator';
        separator.textContent = ' / ';
        breadcrumb.appendChild(separator);
        
        const fileName = document.createElement('span');
        fileName.className = 'breadcrumb-file';
        fileName.textContent = viewingFile;
        breadcrumb.appendChild(fileName);
    }
    
    output.appendChild(breadcrumb);
}

// Render directory listing
function renderDirectory() {
    const dir = getCurrentDir();
    
    // Command simulation
    const cmdLine = document.createElement('div');
    cmdLine.className = 'cmd-line';
    cmdLine.innerHTML = `<span class="prompt-display"><span class="user">vgailitelv</span>@<span class="host">portfolio</span>:<span class="path">${currentPath}</span>$ </span><span class="cmd-text">ls -la</span>`;
    output.appendChild(cmdLine);
    
    // Directory grid
    const grid = document.createElement('div');
    grid.className = 'file-grid';
    
    // Add parent directory if not at root
    if (currentPath !== '~') {
        const parentItem = createFileItem('..', 'dir', '📁', true);
        parentItem.addEventListener('click', () => {
            const parts = currentPath.split('/');
            parts.pop();
            currentPath = parts.join('/') || '~';
            viewingFile = null;
            renderView();
        });
        grid.appendChild(parentItem);
    }
    
    // Add children
    if (dir.children) {
        // Sort: directories first, then files
        const entries = Object.entries(dir.children).sort((a, b) => {
            if (a[1].type === 'dir' && b[1].type !== 'dir') return -1;
            if (a[1].type !== 'dir' && b[1].type === 'dir') return 1;
            return a[0].localeCompare(b[0]);
        });
        
        for (const [name, obj] of entries) {
            const icon = obj.icon || (obj.type === 'dir' ? '📁' : '📄');
            const item = createFileItem(name, obj.type, icon);
            
            item.addEventListener('click', () => {
                if (obj.type === 'dir') {
                    currentPath = currentPath === '~' ? `~/${name}` : `${currentPath}/${name}`;
                    viewingFile = null;
                } else {
                    viewingFile = name;
                }
                renderView();
            });
            
            grid.appendChild(item);
        }
    }
    
    output.appendChild(grid);
}

// Create file/folder item
function createFileItem(name, type, icon, isParent = false) {
    const item = document.createElement('div');
    item.className = `file-item ${type === 'dir' ? 'is-dir' : 'is-file'}`;
    
    const iconSpan = document.createElement('span');
    iconSpan.className = 'file-icon';
    iconSpan.textContent = icon;
    
    const nameSpan = document.createElement('span');
    nameSpan.className = 'file-name';
    nameSpan.textContent = isParent ? '..' : name + (type === 'dir' ? '/' : '');
    
    item.appendChild(iconSpan);
    item.appendChild(nameSpan);
    
    return item;
}

// Render file content
function renderFileContent() {
    const dir = getCurrentDir();
    const file = dir.children[viewingFile];
    
    // Command simulation
    const cmdLine = document.createElement('div');
    cmdLine.className = 'cmd-line';
    cmdLine.innerHTML = `<span class="prompt-display"><span class="user">vgailitelv</span>@<span class="host">portfolio</span>:<span class="path">${currentPath}</span>$ </span><span class="cmd-text">cat ${viewingFile}</span>`;
    output.appendChild(cmdLine);
    
    // Actions bar
    const actionsBar = document.createElement('div');
    actionsBar.className = 'actions-bar';
    
    // Back button
    const backBtn = document.createElement('button');
    backBtn.className = 'action-button';
    backBtn.innerHTML = '← Назад';
    backBtn.addEventListener('click', () => {
        viewingFile = null;
        renderView();
    });
    actionsBar.appendChild(backBtn);
    
    // Open file button for PDFs and images
    if (file.realPath) {
        const openBtn = document.createElement('a');
        openBtn.className = 'action-button primary';
        openBtn.href = file.realPath;
        openBtn.target = '_blank';
        openBtn.innerHTML = '📎 Открыть файл';
        actionsBar.appendChild(openBtn);
    }
    
    output.appendChild(actionsBar);
    
    // File content
    const content = document.createElement('div');
    content.className = 'file-viewer';
    content.innerHTML = file.content;
    
    // If it's an image, show preview
    if (file.type === 'image' && file.realPath) {
        const preview = document.createElement('div');
        preview.className = 'image-preview';
        preview.innerHTML = `<img src="${file.realPath}" alt="${viewingFile}" loading="lazy">`;
        content.appendChild(preview);
    }
    
    // If it's a PDF, show embedded viewer
    if (file.type === 'pdf' && file.realPath) {
        const preview = document.createElement('div');
        preview.className = 'pdf-preview';
        preview.innerHTML = `<iframe src="${file.realPath}" title="${viewingFile}"></iframe>`;
        content.appendChild(preview);
    }
    
    output.appendChild(content);
}

// Update path display
function updatePathDisplay() {
    const displayPath = viewingFile ? `${currentPath}/${viewingFile}` : currentPath;
    pathDisplay.textContent = displayPath;
    document.querySelector('.terminal-title').textContent = `vgailitelv@portfolio: ${displayPath}`;
}

// Start
init();
