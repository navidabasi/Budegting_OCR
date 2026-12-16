import AppLogo from './AppLogo';

/**
 * AuthLayout - Reusable layout for authentication pages (Login, Register)
 * Provides centered layout with card container
 */
export default function AuthLayout({ title, subtitle, children }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-ground px-5 py-8 text-ink">
            <div className="max-w-md w-full">
                <div className="mb-6">
                    <AppLogo className="mb-5 w-40" />
                    <h1 className="font-display text-[28px] font-semibold leading-tight tracking-tight mb-2">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-ink-muted">
                            {subtitle}
                        </p>
                    )}
                </div>
                {children}
            </div>
        </div>
    );
}
