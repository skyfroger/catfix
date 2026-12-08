import { Divider, Layout, Space, Typography } from "antd";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { COOKIE_POLICY_PATH } from "../../utils/cookieConsent";

const { Footer } = Layout;

interface AppFooterProps {
    onOpenCookieSettings: () => void;
}

const AppFooter = ({ onOpenCookieSettings }: AppFooterProps) => {
    const { t } = useTranslation();
    return (
        <Footer
            style={{
                padding: "20px 40px",
            }}
        >
            <Divider />
            <div
                style={{
                    textAlign: "center",
                    marginTop: "10px",
                    marginBottom: "10px",
                }}
            >
                <Space
                    size="middle"
                    wrap
                    separator={<Divider orientation="vertical" />}
                >
                    <Link to={COOKIE_POLICY_PATH}>{t("ui.cookiePolicy")}</Link>
                    <Typography.Link onClick={onOpenCookieSettings}>
                        {t("ui.cookieSettings")}
                    </Typography.Link>
                </Space>
            </div>
            <div
                style={{
                    textAlign: "center",
                }}
            >
                {`© ${t("ui.developerName")}, ${new Date().getFullYear()}`}
            </div>
        </Footer>
    );
};

export default AppFooter;
