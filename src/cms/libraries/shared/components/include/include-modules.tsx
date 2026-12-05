// import { RenderModule, useModuleHelper } from '@/libraries/src/Module';

export interface JIncludeModulesType {
    type: 'modules';
    name: string;
    style?: 'none' | 'card' | 'body'; // TODO
}

export function JIncludeModules({ name: position }: JIncludeModulesType) {
    return <div>TODO: modules for {position}</div>;
}

// export function JIncludeModules({ name: position }: JIncludeModulesType) {
//     const { getModules } = useModuleHelper();
//     const modules = getModules(position);
//
//     return (
//         <>
//             {modules?.map(module => (
//                 <RenderModule key={module.id} module={module} />
//             ))}
//         </>
//     );
// }
