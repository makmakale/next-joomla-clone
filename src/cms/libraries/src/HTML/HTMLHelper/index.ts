import Link from 'next/link';

import PasswordInput from './helpers/PasswordInput';
import Select from './helpers/Select';
import TextInput from './helpers/TextInput';

const HTMLHelper = {
    Link: Link,
    Input: TextInput,
    Password: PasswordInput,
    Select: Select,
};

export default HTMLHelper;
