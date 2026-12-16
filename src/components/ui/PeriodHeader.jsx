import PeriodSwitcher from './PeriodSwitcher';

/** Keep the title, selected dates and optional actions on one line. */
export default function PeriodHeader({ title, p, children }) {
    return (
        <header className="flex min-h-12 items-center gap-2">
            <h1 className="min-w-0 truncate font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-[28px]">{title}</h1>
            <PeriodSwitcher p={p} compact toolbar className="ms-auto min-w-12 max-w-[272px] flex-1" />
            {children && <div className="flex shrink-0 items-center">{children}</div>}
        </header>
    );
}
