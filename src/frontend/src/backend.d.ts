import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface backendInterface {
    addSceneDescription(description: string): Promise<void>;
    getSceneDescriptions(): Promise<Array<string>>;
    getWaitlistCount(): Promise<bigint>;
    joinWaitlist(email: string): Promise<bigint>;
}
