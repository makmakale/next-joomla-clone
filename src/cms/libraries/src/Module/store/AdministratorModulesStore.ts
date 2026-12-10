import dynamic from 'next/dynamic';

const loader = (name: string) => [name, dynamic(() => import(`joomla/cms/administrator/modules/${name}`))];

const AdministratorModulesStore = new Map([loader('mod_login'), loader('mod_loginsupport')]);

export default AdministratorModulesStore;
