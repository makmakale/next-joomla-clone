'use client';

import { cn } from 'cn';
import {
    Select as UISelect,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/libraries/shared/shadcn/ui/select';

type SelectProps = {
    id?: string;
    items: React.ComponentProps<typeof UISelect>['items'];
    name: string;
    defaultValue?: React.ComponentProps<typeof UISelect>['defaultValue'];
    onChange?: React.ComponentProps<typeof UISelect>['onValueChange'];
    invalid?: boolean;
    className?: string;
};

const Select = ({ id, items, name, defaultValue, onChange, invalid, className }: SelectProps) => {
    return (
        <UISelect items={items} name={name} defaultValue={defaultValue} onValueChange={onChange}>
            <SelectTrigger id={id ?? name} className={cn('w-full', className)} aria-invalid={invalid}>
                <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                    {Array.isArray(items) &&
                        items.map(item => (
                            <SelectItem key={item.value} value={item.value.toString()}>
                                {item.label}
                            </SelectItem>
                        ))}
                </SelectGroup>
            </SelectContent>
        </UISelect>
    );
};

export default Select;
