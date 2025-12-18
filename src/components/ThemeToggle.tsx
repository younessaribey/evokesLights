import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
        const initialTheme = savedTheme || 'dark';

        setTheme(initialTheme);

        if (initialTheme === 'dark') {
            document.documentElement.classList.remove('light');
        } else {
            document.documentElement.classList.add('light');
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);

        if (newTheme === 'dark') {
            document.documentElement.classList.remove('light');
        } else {
            document.documentElement.classList.add('light');
        }
    };

    return (
        <button
            onClick={toggleTheme}
            className="fixed bottom-6 right-6 z-[100] flex items-center justify-center w-14 h-14 rounded-2xl bg-card/80 backdrop-blur-xl border border-primary/30 shadow-2xl shadow-primary/20 hover:scale-110 hover:border-primary/60 transition-all duration-500 group"
            aria-label="Toggle theme"
        >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {theme === 'dark' ? (
                <Sun className="w-6 h-6 text-primary relative z-10 group-hover:rotate-180 transition-transform duration-500" />
            ) : (
                <Moon className="w-6 h-6 text-primary relative z-10 group-hover:-rotate-12 transition-transform duration-500" />
            )}
        </button>
    );
}
