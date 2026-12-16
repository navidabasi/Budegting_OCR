import { useTranslation } from '../../languages/useTranslation';
import { useAppStore } from '../../store/appStore';

export default function AppLogo({ className = '' }) {
    const { t } = useTranslation();
    const dark = useAppStore((state) => state.darkMode);
    return (
        <img
            src={dark ? '/brand/quanto-dark.svg' : '/brand/quanto.svg'}
            alt={t('common.appName')}
            width="331"
            height="100"
            className={`h-auto max-w-full ${className}`}
        />
    );
}
