import JIcon from '@/libraries/shared/components/Icon';
import JInclude from '@/libraries/shared/components/include';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    useSidebar,
} from '@/libraries/shared/shadcn/ui/sidebar';
import { useApplication } from '@/libraries/src/Application';
import { useJoomlaTranslations } from '@/libraries/src/Language';
import { useTemplateContext } from '@/libraries/src/Template';
import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import type { PropsWithChildren } from 'react';

import brandLarge from './images/logos/brand-large.svg';
import brandSmall from './images/logos/brand-small.svg';

const Atum = ({ children }: PropsWithChildren) => {
    const { config } = useApplication();
    const { open, toggleSidebar } = useSidebar();
    const { hiddenMenu, cpanel } = useTemplateContext();
    const Text = useJoomlaTranslations('tpl_atum');

    if (!config) return null;

    return (
        <>
            <Sidebar variant="inset" collapsible="icon">
                <SidebarHeader className="h-16">
                    <div className={cn('flex h-full items-center', { 'justify-center': !open })}>
                        {hiddenMenu || cpanel ? (
                            <Image
                                src={open ? brandLarge : brandSmall}
                                alt={Text('TPL_ATUM_BACK_TO_CONTROL_PANEL')}
                                loading="eager"
                                decoding="async"
                                className={`${!open ? 'logo-collapsed' : ''}`}
                            />
                        ) : (
                            <Link href="/administrator">
                                <Image
                                    src={open ? brandLarge : brandSmall}
                                    alt={Text('TPL_ATUM_BACK_TO_CONTROL_PANEL')}
                                    loading="eager"
                                    decoding="async"
                                    className={`${!open ? 'logo-collapsed' : ''}`}
                                />
                            </Link>
                        )}
                    </div>
                </SidebarHeader>

                <SidebarContent>
                    <SidebarGroup>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton onClick={toggleSidebar}>
                                    <JIcon icon={open ? 'toggle-on' : 'toggle-off'} />
                                    {Text('JTOGGLE_SIDEBAR_MENU')}
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>

                        <JInclude type="modules" name="menu" />
                    </SidebarGroup>
                </SidebarContent>
            </Sidebar>

            <SidebarInset className="overflow-hidden">
                <div className="flex flex-1 flex-col">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:px-6 md:py-6">
                            <JInclude type="message" />
                            {children}
                        </div>
                    </div>
                </div>
            </SidebarInset>
        </>
    );
};

export default ({ children }: PropsWithChildren) => (
    <SidebarProvider
        style={
            {
                '--sidebar-width': '18rem',
            } as React.CSSProperties
        }
    >
        <Atum>{children}</Atum>
    </SidebarProvider>
);
