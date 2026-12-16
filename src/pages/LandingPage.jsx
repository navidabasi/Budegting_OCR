import { Cloud, LineChart, ScanLine, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { monthLabel } from '../hooks/useMoney';
import MonthReceipt from '../components/home/MonthReceipt';
import { useTranslation } from '../languages/useTranslation';

const features = [
    ['ocr', ScanLine],
    ['analytics', LineChart],
    ['cloud', Cloud],
    ['offline', WifiOff],
];

// Fixed snapshot of the December demo, independent of signed-in transactions.
const example = {
    month: '2026-12',
    today: new Date(2026, 11, 16),
    wholeBudget: { amount: 2000, status: 'warning' },
    totals: { spent: 1488.85, income: 2350, saved: 0, savingsRate: 0, upcoming: 0, travelByTrip: [] },
};

export default function LandingPage() {
    const { t, languageCode } = useTranslation();

    return (
        <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center gap-10 px-5 py-10 text-ink sm:px-8 sm:py-16 lg:gap-16">
            <section className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
                <div>
                    <h1 className="text-balance font-display text-4xl font-semibold leading-tight tracking-tight lg:text-6xl">
                        {t('auth.landing.title')}
                    </h1>
                    <p className="mt-4 max-w-md text-pretty text-lg text-ink-muted">{t('auth.landing.subtitle')}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link to="/login" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-forest px-6 font-semibold text-white transition-colors hover:bg-primary-700">
                            {t('auth.landing.signIn')}
                        </Link>
                        <Link to="/register" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line-strong bg-surface px-5 font-semibold text-forest-ink transition-colors hover:bg-tint">
                            {t('auth.landing.createAccount')}
                        </Link>
                    </div>
                </div>
                <figure className="min-w-0">
                    <figcaption className="mb-2 flex items-baseline text-sm font-medium text-ink-muted">
                        {t('receipts.card.demoTag')}
                        <span className="lead" aria-hidden="true" />
                        {monthLabel(example.month, languageCode, { long: true })}
                    </figcaption>
                    <MonthReceipt {...example} />
                </figure>
            </section>
            <div className="grid gap-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
                {features.map(([key, Icon]) => (
                    <section key={key}>
                        <h2 className="flex items-center gap-2 font-semibold">
                            <Icon size={18} strokeWidth={1.5} className="shrink-0 text-ink-muted" aria-hidden="true" />
                            {t(`auth.landing.features.${key}Title`)}
                        </h2>
                        <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-muted">{t(`auth.landing.features.${key}Body`)}</p>
                    </section>
                ))}
            </div>
            <section className="max-w-2xl">
                <h2 className="font-display text-xl font-semibold">{t('auth.landing.aboutTitle')}</h2>
                <p className="mt-2 leading-relaxed text-ink-muted">{t('auth.landing.aboutBody')}</p>
            </section>
            <footer className="flex flex-wrap items-center justify-between gap-4 text-sm text-ink-muted">
                <div className="flex gap-5">
                    <a href="/privacy.html" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">{t('auth.landing.privacy')}</a>
                    <a href="/terms.html" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">{t('auth.landing.terms')}</a>
                </div>
                <p>&copy; 2024 Where My Money Went? {t('auth.landing.rights')}</p>
            </footer>
        </main>
    );
}
