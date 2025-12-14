'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function ThemeToggleButton({ className }) {
    const [theme, setTheme] = useState('light')

    // Apply theme to document
    useEffect(() => {
        const root = document.documentElement

        if (theme === 'dark') {
            root.classList.add('dark')
        } else {
            root.classList.remove('dark')
        }
    }, [theme])

    const toggleTheme = () => {
        // View Transition API (if supported)
        if (document.startViewTransition) {
            document.startViewTransition(() => {
                setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
            })
        } else {
            setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
        }
    }

    return (
        <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className={cn(
                'relative overflow-hidden transition-all duration-300 text-foreground cursor-pointer',
                className
            )}
            aria-label="Toggle theme"
        >
            {/* Icon animation */}
            <span
                className={cn(
                    'absolute transition-all duration-300',
                    theme === 'light'
                        ? 'rotate-0 scale-100'
                        : '-rotate-90 scale-0'
                )}
            >
                <Sun className="h-5 w-5" />
            </span>

            <span
                className={cn(
                    'absolute transition-all duration-300',
                    theme === 'dark'
                        ? 'rotate-0 scale-100'
                        : 'rotate-90 scale-0'
                )}
            >
                <Moon className="h-5 w-5" />
            </span>
        </Button>
    )
}
