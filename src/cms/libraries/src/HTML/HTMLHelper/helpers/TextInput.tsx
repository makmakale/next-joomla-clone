'use client';

import { Input } from 'librariesshared/shadcn/ui/input';

const TextInput = ({ invalid, ...props }: React.ComponentProps<typeof Input> & { invalid?: boolean }) => {
    return <Input {...props} aria-invalid={invalid} />;
};

export default TextInput;
