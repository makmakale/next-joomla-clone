'use client';

import { useState } from 'react';

import JIcon from 'librariesshared/components/Icon';
import type { Input } from 'librariesshared/shadcn/ui/input';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from 'librariesshared/shadcn/ui/input-group';

const PasswordInput = ({ invalid, ...props }: React.ComponentProps<typeof Input> & { invalid?: boolean }) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <InputGroup>
            <InputGroupInput {...props} type={showPassword ? 'text' : 'password'} aria-invalid={invalid} />
            <InputGroupAddon align="inline-end">
                <InputGroupButton onClick={() => setShowPassword(prev => !prev)}>
                    <JIcon icon={showPassword ? 'eye' : 'eye-slash'} className="me-0 pt-1" />
                </InputGroupButton>
            </InputGroupAddon>
        </InputGroup>
    );
};

export default PasswordInput;
