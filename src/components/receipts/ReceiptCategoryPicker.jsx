import { useMemo, useState } from 'react';
import { Check, ChevronRight, Search, X } from 'lucide-react';
import { useTranslation } from '../../languages/useTranslation';
import { categoryVisual } from '../../utils/categoryVisual';
import { rankCategories } from '../../utils/quickAdd';
import { IconButton, Sheet } from '../ui';

/** Shared by manual entry and scan review. A choice outside the shortcuts stays visible. */
export default function ReceiptCategoryPicker({ names, transactions, value, suggested, touched, onChange }) {
    const { t, localizeCategory, languageCode } = useTranslation();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const { top, all } = useMemo(
        () => rankCategories({ names, transactions, suggested, limit: 3 }),
        [names, transactions, suggested]
    );
    const shortcuts = value && !top.includes(value) ? [value, ...top.slice(0, 2)] : top;
    const search = query.trim().toLocaleLowerCase(languageCode);
    const results = open ? all
        .map((name) => ({ name, label: localizeCategory(name) }))
        .filter(({ name, label }) => !search || [name, label].some((s) => s.toLocaleLowerCase(languageCode).includes(search)))
        .sort((a, b) => a.label.localeCompare(b.label, languageCode)) : [];

    const close = () => {
        setOpen(false);
        setQuery('');
    };
    const choose = (name) => {
        onChange(name);
        close();
    };

    return (
        <div role="group" aria-label={t('common.labels.category')} data-testid="receipt-category">
            <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-ink-muted">
                    {t('common.labels.category')}
                    {!touched && suggested && value === suggested ? <span className="font-normal"> · {t('quickAdd.suggested')}</span> : null}
                </span>
                <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}
                    className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-lg text-[13px] font-semibold text-forest-ink hover:underline">
                    {t('quickAdd.allCategories')}
                    <ChevronRight className="rtl:rotate-180" size={16} aria-hidden="true" />
                </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {shortcuts.map((name) => {
                    const selected = name === value;
                    const { Icon } = categoryVisual(name);
                    return (
                        <button key={name} type="button" aria-pressed={selected} onClick={() => choose(name)}
                            className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-[13px] max-[359px]:text-xs font-medium leading-4 transition-colors hover:border-forest-ink ${selected ? 'border-forest-ink bg-mint text-forest-ink' : 'border-line-strong bg-surface text-ink'}`}>
                            {selected ? <Check size={18} aria-hidden="true" /> : <Icon size={18} strokeWidth={1.6} className="text-ink-muted" aria-hidden="true" />}
                            <bdi lang={languageCode} className="max-w-full hyphens-auto [overflow-wrap:anywhere]">{localizeCategory(name)}</bdi>
                        </button>
                    );
                })}
            </div>
            <Sheet open={open} onClose={close} label={t('quickAdd.allCategories')}>
                <div className="flex h-[min(74dvh,580px)] min-h-0 flex-col gap-3 px-5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-display text-xl font-semibold text-ink">{t('quickAdd.allCategories')}</h2>
                        <IconButton label={t('common.actions.close')} icon={X} onClick={close} />
                    </div>
                    <label className="flex min-h-12 items-center gap-2 rounded-xl border border-line-strong bg-surface px-3 text-ink-muted focus-within:ring-2 focus-within:ring-forest-ink">
                        <Search size={18} aria-hidden="true" />
                        <input type="search" dir="auto" value={query} onChange={(e) => setQuery(e.target.value)}
                            aria-label={t('quickAdd.searchCategories')} placeholder={t('quickAdd.searchCategories')}
                            className="h-11 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-muted" />
                    </label>
                    <div className="min-h-0 flex-1 divide-y divide-line overflow-y-auto overscroll-contain">
                        {results.map(({ name, label }) => {
                            const { Icon } = categoryVisual(name);
                            return (
                                <button key={name} type="button" aria-pressed={name === value} onClick={() => choose(name)}
                                    className="flex min-h-12 w-full items-center gap-3 px-2 py-2 text-start text-sm font-medium text-ink hover:bg-tint focus-visible:outline-offset-[-2px] aria-pressed:bg-mint aria-pressed:text-forest-ink">
                                    <Icon size={18} strokeWidth={1.6} className="shrink-0" aria-hidden="true" />
                                    <bdi className="min-w-0 flex-1 [overflow-wrap:anywhere]">{label}</bdi>
                                    {name === value ? <Check size={18} className="shrink-0" aria-hidden="true" /> : null}
                                </button>
                            );
                        })}
                        {!results.length && <p role="status" className="py-6 text-center text-sm text-ink-muted">{t('quickAdd.noMatchingCategories')}</p>}
                    </div>
                </div>
            </Sheet>
        </div>
    );
}
