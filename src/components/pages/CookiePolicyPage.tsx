import { motion } from "framer-motion";
import { basicAnimations } from "../../utils/animations";
import { useTranslation } from "react-i18next";
import { Divider, Card, Typography } from "antd";
import { Helmet } from "react-helmet-async";

import { useEffect, useState } from "react";
import MarkdownRenderer from "../ui/MarkdownRenderer";

function CookiePolicyPage() {
    const { t, i18n } = useTranslation();
    const [content, setContent] = useState<string | null>(null);

    useEffect(() => {
        fetch(
            `${import.meta.env.VITE_BASE_URL || "/"}content/cookies.${
                i18n.language
            }.md`
        )
            .then((response) => response.text())
            .then((text) => setContent(text))
            .catch((error) => console.error("Error loading markdown:", error));
    }, [i18n.language]);

    return (
        <>
            <Helmet>
                <title>{t("meta.cookies")}</title>
                <meta
                    name="description"
                    content={t("ui.cookiePolicyDescription")}
                />
            </Helmet>
            <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={basicAnimations}
            >
                <Card>
                    <Typography.Title>{t("ui.cookiePolicy")}</Typography.Title>
                    <Divider />
                    <MarkdownRenderer components={null} source={content} />
                </Card>
            </motion.div>
        </>
    );
}

export default CookiePolicyPage;
