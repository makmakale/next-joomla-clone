import joomla from './joomla.json';

import tpl_atum from './tpl_atum.json';
import tpl_atum_sys from './tpl_atum.sys.json';

import mod_login from './mod_login.json';
import mod_login_sys from './mod_login.sys.json';

import mod_loginsupport from './mod_loginsupport.json';

export default {
    ...joomla,
    tpl_atum:{
        ...tpl_atum,
        ...tpl_atum_sys,
    },
    mod_login: {
        ...mod_login,
        ...mod_login_sys,
    },
    mod_loginsupport:{
        ...mod_loginsupport
    }
};