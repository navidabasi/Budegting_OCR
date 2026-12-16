import Card from './Card';

/**
 * SettingsCard - Reusable card component for settings sections
 * Displays icon, title, and content in a consistent format
 */
export default function SettingsCard({ 
    icon: Icon, 
    title, 
    children,
    iconColor = 'text-ink-muted',
    className = '' 
}) {
    return (
        <Card className={className}>
            <div className="flex items-center gap-2 mb-4">
                {Icon && <Icon className={iconColor} size={18} strokeWidth={1.5} aria-hidden="true" />}
                <h3 className="font-semibold text-ink">{title}</h3>
            </div>
            {children}
        </Card>
    );
}
