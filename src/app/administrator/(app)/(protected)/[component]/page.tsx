export default async ({ params, searchParams }: PageProps<'/administrator/[component]'>) => {
    const { component } = await params;
    const search = await searchParams;

    return (
        <ul>
            <li>component: {component}</li>
            <li>
                <pre>{JSON.stringify(search, null, 2)}</pre>
            </li>
        </ul>
    );
};
