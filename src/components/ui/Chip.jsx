/** Button used for filters, categories, dates and accounts. 44 px tall (touch target). */
const TONES = {
    default: 'border-line-strong bg-surface text-ink',
    suggested: 'border-forest-ink bg-surface text-forest-ink',
    warn: 'border-warn-edge bg-surface text-warn-ink',
};

export default function Chip({ selected = false, tone = 'default', size = 'md', icon: Icon, children, className = '', ...rest }) {
    const sizing = size === 'sm' ? 'h-11 px-3 text-[13px]' : 'h-11 px-3 text-sm';
    const look = selected ? 'border-forest-ink bg-mint text-forest-ink' : TONES[tone] || TONES.default;
    return (
        <button
            type="button"
            aria-pressed={selected}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] border font-medium hover:border-forest-ink transition-colors duration-press ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-ink active:opacity-80 ${sizing} ${look} ${className}`}
            {...rest}
        >
            {Icon ? <Icon size={16} aria-hidden="true" /> : null}
            {children}
        </button>
    );
}

/** Horizontally scrolling row of chips (no visible scrollbar). */
export function ChipRow({ children, className = '' }) {
    return <div className={`no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 ${className}`}>{children}</div>;
}
