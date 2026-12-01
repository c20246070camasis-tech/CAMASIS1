import { Link } from '@inertiajs/react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
    variant?: 'default' | 'login';
}

export default function AuthSimpleLayout({ children, title, description, variant = 'default' }: AuthLayoutProps) {
    const isLogin = variant === 'login';

    return (
        <div
            className={`flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 ${
                isLogin ? 'bg-[#090a0c] text-white' : 'bg-background'
            }`}
        >
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    <div className={`flex flex-col items-center ${isLogin ? 'gap-5' : 'gap-4'}`}>
                        <Link href={route('home')} className="flex flex-col items-center gap-2 font-medium">
                            <div
                                className={`mb-1 flex items-center justify-center overflow-hidden rounded-md ${
                                    isLogin ? 'h-28 w-36 p-1' : 'h-9 w-12 p-0.5'
                                }`}
                            >
                                <img
                                    src={isLogin ? '/camasis-login-logo.png' : '/camasis-logo.png'}
                                    alt="LibLearn"
                                    className="h-full w-full object-contain"
                                />
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className={`text-xl font-semibold ${isLogin ? 'text-white' : ''}`}>{title}</h1>
                            <p className={`text-center text-sm ${isLogin ? 'text-gray-300' : 'text-muted-foreground'}`}>
                                {description}
                            </p>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
