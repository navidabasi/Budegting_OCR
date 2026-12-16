import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, Search, Sparkles, Tags, X } from 'lucide-react';
import { useTranslation } from '../../languages/useTranslation';
import { IconButton } from '../ui';

/** Search temporarily occupies the title row so the filter bar and list stay put. */
export default function ActivityToolbar({ searching, onSearching, query, onQuery, onRemember, onView, onCategorise }) {
    const { t } = useTranslation();
    const trigger = useRef(null);
    const close = ({ clear }) => {
        if (clear) onQuery('');
        else onRemember();
        onSearching(false);
        requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
    };

    return (
        <header className="flex h-11 shrink-0 items-center gap-1 px-5" data-testid="activity-toolbar">
            <h1 className={searching ? 'sr-only' : 'min-w-0 flex-1 truncate font-display text-2xl font-semibold tracking-tight text-ink sm:text-[28px]'}>
                {t('nav.activity')}
            </h1>
            {searching ? (
                <>
                    <label className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-xl bg-surface px-3 text-ink-muted ring-1 ring-line-strong focus-within:ring-forest-ink">
                        <Search size={18} aria-hidden="true" className="shrink-0" />
                        <input
                            type="search"
                            autoFocus
                            inputMode="search"
                            enterKeyHint="search"
                            aria-label={t('activity.search')}
                            placeholder={t('filters.searchPlaceholder')}
                            title={t('filters.searchHint')}
                            value={query}
                            onChange={(e) => onQuery(e.target.value)}
                            onBlur={onRemember}
                            onKeyDown={(e) => {
                                if (e.nativeEvent.isComposing) return;
                                if (e.key === 'Enter' || e.key === 'Escape') {
                                    e.preventDefault();
                                    close({ clear: e.key === 'Escape' });
                                }
                            }}
                            className="no-native-clear h-full min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-muted"
                            data-testid="activity-search"
                        />
                    </label>
                    <IconButton label={t('activity.clear')} icon={X} onClick={() => close({ clear: true })} />
                </>
            ) : (
                <div className="flex shrink-0 items-center">
                    <IconButton ref={trigger} label={t('activity.search')} title={t('activity.search')} icon={Search} className="hover:bg-tint" onClick={() => onSearching(true)} />
                    {onCategorise && (
                        <IconButton label={t('categorise.action')} title={t('categorise.action')} icon={Sparkles} className="!text-forest-ink hover:bg-mint" onClick={onCategorise} data-testid="categorise-ai" />
                    )}
                    <IconButton label={t('activity.view')} title={t('activity.view')} icon={ArrowUpDown} className="hover:bg-tint" onClick={onView} data-testid="view-button" />
                    <Link to="/groups" title={t('receipts.page.groups')} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-tint" data-testid="groups-link">
                        <Tags size={20} aria-hidden="true" />
                        <span className="sr-only">{t('receipts.page.groups')}</span>
                    </Link>
                </div>
            )}
        </header>
    );
}
