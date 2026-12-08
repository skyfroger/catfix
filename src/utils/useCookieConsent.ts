import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import * as CookieConsent from "vanilla-cookieconsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";

import {
    ANALYTICS_CATEGORY,
    buildCookieConsentConfig,
} from "./cookieConsent";

/**
 * Хук инициализирует окно cookie consent и следит за состоянием согласия
 * пользователя на статистические файлы cookie.
 */
export function useCookieConsent() {
    const { i18n } = useTranslation();
    const [analyticsAccepted, setAnalyticsAccepted] = useState(false);

    const syncState = useCallback(() => {
        setAnalyticsAccepted(
            CookieConsent.acceptedCategory(ANALYTICS_CATEGORY)
        );
    }, []);

    // Первичная инициализация библиотеки. `run` защищена внутренним флагом,
    // поэтому повторный вызов (например, в StrictMode) безопасен.
    useEffect(() => {
        CookieConsent.run(
            buildCookieConsentConfig({
                defaultLanguage: i18n.language,
                onConsentChange: syncState,
            })
        ).then(syncState);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Синхронизация языка окна cookie consent с языком приложения.
    useEffect(() => {
        const code = (i18n.language || "ru").slice(0, 2).toLowerCase();
        CookieConsent.setLanguage(code, true).catch(() => {
            /* язык ещё не загружен — не критично */
        });
    }, [i18n.language]);

    const openCookiePreferences = useCallback(() => {
        CookieConsent.showPreferences();
    }, []);

    return { analyticsAccepted, openCookiePreferences };
}
