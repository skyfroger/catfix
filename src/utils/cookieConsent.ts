import type * as CookieConsent from "vanilla-cookieconsent";

/**
 * Название категории статистических файлов cookie.
 * Используется для проверки согласия пользователя перед запуском
 * сервисов веб-аналитики (Яндекс.Метрика).
 */
export const ANALYTICS_CATEGORY = "analytics";

/**
 * Название категории необходимых файлов cookie.
 */
export const NECESSARY_CATEGORY = "necessary";

/**
 * Базовый путь размещения приложения (совпадает с basename роутера).
 */
const baseUrl = import.meta.env.VITE_BASE_URL || "/";

/**
 * Адрес страницы с политикой в отношении обработки файлов cookie.
 */
export const COOKIE_POLICY_PATH = "/cookies";

/**
 * Полная (относительно корня сайта) ссылка на страницу с политикой.
 * Ссылки внутри окна cookie consent — это обычные <a href>, поэтому
 * префикс подкаталога добавляется вручную.
 */
export const cookiePolicyHref = `${baseUrl.replace(
    /\/+$/,
    ""
)}${COOKIE_POLICY_PATH}`;

interface CookieTableRow {
    [key: string]: string;
    name: string;
    purpose: string;
    duration: string;
}

const policyLink = (): string =>
    `<a href='${cookiePolicyHref}' class='cc__link'>`;

const cookieTable = (
    caption: string,
    headers: { name: string; purpose: string; duration: string },
    body: CookieTableRow[]
): CookieConsent.CookieTable => ({
    caption,
    headers,
    body,
});

/**
 * Переводы окна cookie consent на языки приложения.
 */
const translations: Record<string, CookieConsent.Translation> = {
    ru: {
        consentModal: {
            label: "Согласие на использование файлов cookie",
            title: "Этот сайт использует файлы cookie",
            description:
                "Мы используем файлы cookie, чтобы сайт работал корректно, а также статистические файлы cookie, чтобы анализировать, как посетители пользуются сайтом. Вы можете принять все файлы cookie или настроить их использование. Необходимые файлы cookie нужны для работы сайта и отключению не подлежат. Подробнее — в " +
                policyLink() +
                "политике в отношении обработки файлов cookie</a>.",
            acceptAllBtn: "Принять все",
            acceptNecessaryBtn: "Только необходимые",
            showPreferencesBtn: "Настроить",
            footer:
                policyLink() +
                "Политика в отношении обработки файлов cookie</a>",
        },
        preferencesModal: {
            title: "Настройки файлов cookie",
            acceptAllBtn: "Принять все",
            acceptNecessaryBtn: "Принять необходимые",
            savePreferencesBtn: "Сохранить настройки",
            closeIconLabel: "Закрыть",
            sections: [
                {
                    title: "Обработка файлов cookie",
                    description:
                        "Вы можете включить или отключить статистические файлы cookie. Необходимые файлы cookie обеспечивают работу сайта и отключению не подлежат. Свой выбор можно изменить в любой момент, воспользовавшись ссылкой «Настройка файлов cookie» в подвале сайта.",
                },
                {
                    title: "Необходимые",
                    description:
                        "Эти файлы cookie обеспечивают корректную работу сайта и сохранение вашего выбора. Без них сайт не может работать надлежащим образом.",
                    linkedCategory: NECESSARY_CATEGORY,
                    cookieTable: cookieTable(
                        "Необходимые файлы cookie",
                        {
                            name: "Название",
                            purpose: "Назначение",
                            duration: "Срок хранения",
                        },
                        [
                            {
                                name: "catfix_cookie_consent",
                                purpose:
                                    "Сохранение настроек пользователя в отношении файлов cookie",
                                duration: "12 месяцев",
                            },
                        ]
                    ),
                },
                {
                    title: "Статистические",
                    description:
                        "Эти файлы cookie помогают понять, как посетители пользуются сайтом, какие страницы наиболее и наименее популярны. Данные собираются в обобщённом виде с помощью сервиса веб-аналитики Яндекс.Метрика.",
                    linkedCategory: ANALYTICS_CATEGORY,
                    cookieTable: cookieTable(
                        "Статистические файлы cookie",
                        {
                            name: "Название",
                            purpose: "Назначение",
                            duration: "Срок хранения",
                        },
                        [
                            {
                                name: "_ym_uid",
                                purpose: "Идентификатор посетителя",
                                duration: "1 год",
                            },
                            {
                                name: "_ym_d",
                                purpose: "Дата первого посещения сайта",
                                duration: "1 год",
                            },
                            {
                                name: "_ym_isad",
                                purpose:
                                    "Определение наличия блокировщика рекламы",
                                duration: "1 сутки",
                            },
                            {
                                name: "_ym_visorc",
                                purpose:
                                    "Корректная работа сервиса Вебвизор",
                                duration: "30 минут",
                            },
                            {
                                name: "ymex",
                                purpose: "Срок хранения идентификатора счётчика",
                                duration: "1 год",
                            },
                        ]
                    ),
                },
            ],
        },
    },
    be: {
        consentModal: {
            label: "Згода на выкарыстанне файлаў cookie",
            title: "Гэты сайт выкарыстоўвае файлы cookie",
            description:
                "Мы выкарыстоўваем файлы cookie, каб сайт працаваў карэктна, а таксама статыстычныя файлы cookie, каб аналізаваць, як наведвальнікі карыстаюцца сайтам. Вы можаце прыняць усе файлы cookie або наладзіць іх выкарыстанне. Неабходныя файлы cookie патрэбны для працы сайта і не могуць быць адключаныя. Падрабязней — у " +
                policyLink() +
                "палітыцы ў дачыненні да апрацоўкі файлаў cookie</a>.",
            acceptAllBtn: "Прыняць усе",
            acceptNecessaryBtn: "Толькі неабходныя",
            showPreferencesBtn: "Наладзіць",
            footer:
                policyLink() +
                "Палітыка ў дачыненні да апрацоўкі файлаў cookie</a>",
        },
        preferencesModal: {
            title: "Налады файлаў cookie",
            acceptAllBtn: "Прыняць усе",
            acceptNecessaryBtn: "Прыняць неабходныя",
            savePreferencesBtn: "Захаваць налады",
            closeIconLabel: "Зачыніць",
            sections: [
                {
                    title: "Апрацоўка файлаў cookie",
                    description:
                        "Вы можаце ўключыць або адключыць статыстычныя файлы cookie. Неабходныя файлы cookie забяспечваюць працу сайта і не могуць быць адключаныя. Свой выбар можна змяніць у любы момант, скарыстаўшыся спасылкай «Налады файлаў cookie» у падвале сайта.",
                },
                {
                    title: "Неабходныя",
                    description:
                        "Гэтыя файлы cookie забяспечваюць карэктную працу сайта і захаванне вашага выбару. Без іх сайт не можа працаваць належным чынам.",
                    linkedCategory: NECESSARY_CATEGORY,
                    cookieTable: cookieTable(
                        "Неабходныя файлы cookie",
                        {
                            name: "Назва",
                            purpose: "Прызначэнне",
                            duration: "Тэрмін захавання",
                        },
                        [
                            {
                                name: "catfix_cookie_consent",
                                purpose:
                                    "Захаванне наладаў карыстальніка ў дачыненні да файлаў cookie",
                                duration: "12 месяцаў",
                            },
                        ]
                    ),
                },
                {
                    title: "Статыстычныя",
                    description:
                        "Гэтыя файлы cookie дапамагаюць зразумець, як наведвальнікі карыстаюцца сайтам, якія старонкі найбольш і найменш папулярныя. Даныя збіраюцца ў абагульненым выглядзе з дапамогай сэрвісу вэб-аналітыкі Яндекс.Метрыка.",
                    linkedCategory: ANALYTICS_CATEGORY,
                    cookieTable: cookieTable(
                        "Статыстычныя файлы cookie",
                        {
                            name: "Назва",
                            purpose: "Прызначэнне",
                            duration: "Тэрмін захавання",
                        },
                        [
                            {
                                name: "_ym_uid",
                                purpose: "Ідэнтыфікатар наведвальніка",
                                duration: "1 год",
                            },
                            {
                                name: "_ym_d",
                                purpose:
                                    "Дата першага наведвання сайта",
                                duration: "1 год",
                            },
                            {
                                name: "_ym_isad",
                                purpose:
                                    "Вызначэнне наяўнасці блакавальніка рэкламы",
                                duration: "1 суткі",
                            },
                            {
                                name: "_ym_visorc",
                                purpose:
                                    "Карэктная праца сэрвісу Вэбвізар",
                                duration: "30 хвілін",
                            },
                            {
                                name: "ymex",
                                purpose: "Тэрмін захавання ідэнтыфікатара лічыльніка",
                                duration: "1 год",
                            },
                        ]
                    ),
                },
            ],
        },
    },
    en: {
        consentModal: {
            label: "Cookie consent",
            title: "This website uses cookies",
            description:
                "We use cookies to make the website work properly, and statistical cookies to analyse how visitors use the website. You can accept all cookies or customise their use. Necessary cookies are required for the website to work and cannot be disabled. Learn more in our " +
                policyLink() +
                "cookie policy</a>.",
            acceptAllBtn: "Accept all",
            acceptNecessaryBtn: "Necessary only",
            showPreferencesBtn: "Customise",
            footer:
                policyLink() +
                "Cookie policy</a>",
        },
        preferencesModal: {
            title: "Cookie settings",
            acceptAllBtn: "Accept all",
            acceptNecessaryBtn: "Accept necessary",
            savePreferencesBtn: "Save settings",
            closeIconLabel: "Close",
            sections: [
                {
                    title: "About cookies",
                    description:
                        "You can enable or disable statistical cookies. Necessary cookies keep the website running and cannot be disabled. You can change your choice at any time using the “Cookie settings” link in the website footer.",
                },
                {
                    title: "Necessary",
                    description:
                        "These cookies ensure the correct operation of the website and store your choice. Without them the website cannot work properly.",
                    linkedCategory: NECESSARY_CATEGORY,
                    cookieTable: cookieTable(
                        "Necessary cookies",
                        {
                            name: "Name",
                            purpose: "Purpose",
                            duration: "Retention period",
                        },
                        [
                            {
                                name: "catfix_cookie_consent",
                                purpose:
                                    "Stores the user's cookie preferences",
                                duration: "12 months",
                            },
                        ]
                    ),
                },
                {
                    title: "Statistical",
                    description:
                        "These cookies help to understand how visitors use the website and which pages are most and least popular. The data is collected in an aggregated form using the Yandex.Metrica web analytics service.",
                    linkedCategory: ANALYTICS_CATEGORY,
                    cookieTable: cookieTable(
                        "Statistical cookies",
                        {
                            name: "Name",
                            purpose: "Purpose",
                            duration: "Retention period",
                        },
                        [
                            {
                                name: "_ym_uid",
                                purpose: "Visitor identifier",
                                duration: "1 year",
                            },
                            {
                                name: "_ym_d",
                                purpose: "Date of the first visit",
                                duration: "1 year",
                            },
                            {
                                name: "_ym_isad",
                                purpose: "Detects ad blockers",
                                duration: "1 day",
                            },
                            {
                                name: "_ym_visorc",
                                purpose:
                                    "Correct operation of the Webvisor service",
                                duration: "30 minutes",
                            },
                            {
                                name: "ymex",
                                purpose: "Counter identifier retention period",
                                duration: "1 year",
                            },
                        ]
                    ),
                },
            ],
        },
    },
};

interface BuildConfigOptions {
    /** Язык по умолчанию, берётся из текущей локали приложения. */
    defaultLanguage: string;
    /** Вызывается при первом согласии и при каждом изменении настроек. */
    onConsentChange?: () => void;
}

/**
 * Собирает конфигурацию для библиотеки vanilla-cookieconsent.
 */
export function buildCookieConsentConfig({
    defaultLanguage,
    onConsentChange,
}: BuildConfigOptions): CookieConsent.CookieConsentConfig {
    const normalizedLanguage = defaultLanguage.slice(0, 2).toLowerCase();

    return {
        mode: "opt-in",
        autoShow: true,
        // Изменение этой версии потребует повторного согласия пользователя
        // после обновления текста политики.
        revision: 1,
        hideFromBots: true,
        autoClearCookies: true,
        guiOptions: {
            consentModal: {
                layout: "box",
                position: "bottom center",
                equalWeightButtons: true,
            },
            preferencesModal: {
                layout: "box",
                equalWeightButtons: true,
            },
        },
        categories: {
            [NECESSARY_CATEGORY]: {
                readOnly: true,
            },
            [ANALYTICS_CATEGORY]: {
                autoClear: {
                    cookies: [
                        // Файлы cookie сервиса Яндекс.Метрика
                        { name: /^(_ym|ymex)/ },
                    ],
                    // После отзыва согласия страница перезагружается,
                    // чтобы счётчик Метрики не продолжал работу.
                    reloadPage: true,
                },
            },
        },
        language: {
            default: translations[normalizedLanguage]
                ? normalizedLanguage
                : "ru",
            translations,
        },
        cookie: {
            name: "catfix_cookie_consent",
            expiresAfterDays: 365,
        },
        onFirstConsent: () => onConsentChange?.(),
        onConsent: () => onConsentChange?.(),
        onChange: () => onConsentChange?.(),
    };
}
