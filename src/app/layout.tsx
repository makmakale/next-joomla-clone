import { Roboto } from 'next/font/google';

import type { Metadata } from 'next';

import { TooltipProvider } from '@/libraries/shared/shadcn/ui/tooltip';
import { linkedIcons } from '@/libraries/vendor/icons';
import { TanstackQuery } from '@/libraries/vendor/wrappers';

import '@/libraries/shared/shadcn/globals.css';
import { cn } from "@/cms/libraries/shared/shadcn/utils";

export const metadata: Metadata = {
    icons: { other: linkedIcons },
};

const roboto = Roboto({subsets:['latin'],variable:'--font-sans'});

export default async function Layout({ children }: LayoutProps<'/'>) {
    return (
        <html suppressHydrationWarning className={cn("font-sans", roboto.variable)}>
            <body className={roboto.className}>
                <TanstackQuery>
                    <TooltipProvider>{children}</TooltipProvider>
                </TanstackQuery>
            </body>
        </html>
    );
}
