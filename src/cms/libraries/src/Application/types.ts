export interface ApplicationProps {
    clientId: number;
    name: string;
    initialQuery?: Record<string, unknown>;
    session?: unknown | null;
}
