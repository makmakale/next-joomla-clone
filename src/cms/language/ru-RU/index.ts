import joomla from './joomla.json';

import tpl_cassiopeia from './tpl_cassiopeia.json';
import tpl_cassiopeia_sys from './tpl_cassiopeia.sys.json';

export default {
    ...joomla,
    tpl_cassiopeia: {
        ...tpl_cassiopeia,
        ...tpl_cassiopeia_sys,
    },
};