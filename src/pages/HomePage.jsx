import { Suspense, lazy, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLogo from '../components/common/AppLogo';
import ConversionNote from '../components/common/ConversionNote';
import { Plane, Settings } from 'lucide-react';
import { IconButton, PeriodSwitcher } from '../components/ui';
import MonthReceipt from '../components/home/MonthReceipt';
import TripBanner from '../components/home/TripBanner';
import InsightCard from '../components/home/InsightCard';
import SaveTeaser from '../components/home/SaveTeaser';
import BudgetStrip from '../components/home/BudgetStrip';
import UpcomingBills from '../components/home/UpcomingBills';
import EmptyHome from '../components/home/EmptyHome';
import DraftBanner from '../components/home/DraftBanner';
import BreakdownLink from '../components/home/BreakdownLink';
import SharedLink from '../components/home/SharedLink';
import GroupsOverview from '../components/groups/GroupsOverview';
import SyncChip from '../components/sync/SyncChip';
import StartTripSheet from '../components/plan/StartTripSheet';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAppStore } from '../store/appStore';
import { useActiveTrip } from '../data/hooks';
import { usePlanData } from '../hooks/usePlanData';
import { usePeriod } from '../hooks/usePayCycle';
import { periodSpecOf } from '../utils/period';
import { useTranslation } from '../languages/useTranslation';
import { computeInsights } from '../services/insightsEngine';
import { computeOpportunities } from '../services/savingsOpportunities';
import { useDismissedOpportunities } from '../hooks/useDismissedOpportunities';
import { categoryBudgets, WHOLE_MONTH } from '../utils/budgetMath';
import { monthTotals } from '../utils/money';
import { tripTotals } from '../utils/tripMath';
import { getTrackingStatus } from '../utils/tracking';

const HomeCharts = lazy(() => import('../components/home/HomeCharts'));

/** Home (docs/design/Main.dc.html): the month as a receipt, trip banner, top insight, budgets strip, upcoming bills, charts. */
export default function HomePage() {
    const navigate = useNavigate();
    const { t, languageCode } = useTranslation();
    const p = usePeriod();
    const month = p.period;
    const { transactions, trips, groups, accounts, budgets, goals, currency, loading } = usePlanData();
    const { trip: activeTrip } = useActiveTrip();
    const [tripOpen, setTripOpen] = useState(false);
    const today = useMemo(() => new Date(), []);

    const totals = useMemo(() => monthTotals(transactions, month, { trips, accounts }), [transactions, month, trips, accounts]);
    const rows = useMemo(() => categoryBudgets(budgets, transactions, month, trips, { today, accounts }), [budgets, transactions, month, trips, accounts, today]);
    const finding = useMemo(() => computeInsights({ transactions, budgets, goals, accounts, trips, groups, month, today, currency })[0] || null, [transactions, budgets, goals, accounts, trips, groups, month, today, currency]);
    const { dismissed } = useDismissedOpportunities(p.today);
    const ways = useMemo(() => computeOpportunities({ transactions, budgets, goals, accounts, trips, groups, period: month, today: p.today, dismissed }).top, [transactions, budgets, goals, accounts, trips, groups, month, p.today, dismissed]);
    const unpaid = useMemo(
        () => transactions.filter((tx) => (tx.transactionType || 'expense') === 'expense' && getTrackingStatus(tx) === 'open').sort((a, b) => String(a.date).localeCompare(String(b.date))),
        [transactions]
    );
    const tripStats = useMemo(() => (activeTrip ? tripTotals(activeTrip, transactions, { today }) : null), [activeTrip, transactions, today]);

    if (loading) return <LoadingSpinner className="pb-20" />;

    const title = p.kind === 'month' ? p.label : p.kind === 'cycle' ? (p.isCurrent ? t('period.titleCurrent') : t('period.titleCycle')) : t('period.custom');
    const empty = transactions.length === 0;

    return (
        <main className="flex flex-col gap-4 px-5 pb-32 desk:gap-6 desk:px-8 desk:pb-12 pt-[max(env(safe-area-inset-top),16px)]">
            <header className="grid grid-cols-[1fr_auto] items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
                <h1>
                    <AppLogo className="w-20" />
                    <span className="sr-only">{title}</span>
                </h1>
                <PeriodSwitcher p={p} compact className="col-span-2 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1" />
                <div className="col-start-2 row-start-1 flex justify-self-end sm:col-start-3">
                    {!activeTrip ? <IconButton label={t('trips.start')} icon={Plane} className="hover:bg-tint" onClick={() => setTripOpen(true)} /> : null}
                    <IconButton label={t('navigation.settings')} icon={Settings} className="hover:bg-tint" onClick={() => navigate('/settings')} />
                </div>
            </header>

            <SyncChip />
            <DraftBanner />

            {activeTrip && tripStats ? <TripBanner trip={activeTrip} totals={tripStats} /> : null}

            {empty ? (
                <EmptyHome />
            ) : (
                <>
                    <div className="grid gap-4 desk:grid-cols-[1.15fr_1fr] desk:items-start desk:gap-6">
                        <div className="flex min-w-0 flex-col gap-4">
                            <MonthReceipt month={month} totals={totals} wholeBudget={rows.find((r) => r.category === WHOLE_MONTH) || null} today={today} />
                            <ConversionNote transactions={transactions} period={month} hint className="px-1" />
                            {/* the ways to save are the more useful entry to Insights; the top finding shows when there are none */}
                            {ways.length > 0 ? <SaveTeaser opportunities={ways} periodSpec={periodSpecOf(month)} /> : <InsightCard finding={finding} />}
                        </div>
                        <div className="flex min-w-0 flex-col gap-4">
                            <BudgetStrip rows={rows} month={periodSpecOf(month)} />
                            <BreakdownLink month={periodSpecOf(month)} />
                            <SharedLink />
                            <UpcomingBills unpaid={unpaid} today={today} />
                            <GroupsOverview groups={groups} transactions={transactions} period={month} currency={currency} limit={3} hideEmpty testId="home-groups" />
                        </div>
                    </div>
                    <Suspense fallback={<div className="h-48 rounded-[20px] bg-line" aria-hidden="true" />}>
                        <HomeCharts transactions={transactions} trips={trips} month={month} today={today} />
                    </Suspense>
                </>
            )}
            <StartTripSheet open={tripOpen} onClose={() => setTripOpen(false)} />
        </main>
    );
}
