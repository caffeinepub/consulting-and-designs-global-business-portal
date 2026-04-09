import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Opportunity {
    status: string;
    title: string;
    country: string;
    investmentRangeMax: bigint;
    investmentRangeMin: bigint;
    createdAt: bigint;
    description: string;
    opportunityType: string;
    contactEmail: string;
    providerId: Principal;
    industry: string;
}
export interface OpportunityWithId {
    id: bigint;
    opportunity: Opportunity;
}
export interface GalleryImage {
    id: string;
    blob: ExternalBlob;
    fileName: string;
    uploadedAt: bigint;
}
export interface SeekerProfile {
    bio: string;
    country: string;
    investmentCapacity: bigint;
    seekerId: Principal;
    website: string;
    companyName: string;
    industries: string;
}
export interface InterestRequest {
    createdAt: bigint;
    seekerId: Principal;
    opportunityId: bigint;
    message: string;
}
export interface UserProfile {
    name: string;
    role: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addGalleryImage(blob: ExternalBlob, fileName: string): Promise<string>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createOpportunity(title: string, description: string, industry: string, opportunityType: string, country: string, investmentRangeMin: bigint, investmentRangeMax: bigint, contactEmail: string): Promise<bigint>;
    createOrUpdateSeekerProfile(profile: SeekerProfile): Promise<void>;
    deactivateOpportunity(id: bigint): Promise<void>;
    deleteGalleryImage(id: string): Promise<boolean>;
    deleteOpportunity(id: bigint): Promise<void>;
    expressInterest(opportunityId: bigint, message: string): Promise<bigint>;
    getAllActiveOpportunities(): Promise<Array<Opportunity>>;
    getAllGalleryImages(): Promise<Array<GalleryImage>>;
    getAllOpportunities(): Promise<Array<Opportunity>>;
    getAllOpportunitiesByProvider(providerId: Principal): Promise<Array<Opportunity>>;
    getAllUsers(): Promise<Array<Principal>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getInterestsForOpportunity(opportunityId: bigint): Promise<Array<InterestRequest>>;
    getOpportunity(id: bigint): Promise<Opportunity>;
    getPlatformStats(): Promise<{
        totalInterests: bigint;
        totalSeekers: bigint;
        activeOpportunities: bigint;
        totalOpportunities: bigint;
    }>;
    getPublicAllOpportunities(): Promise<Array<Opportunity>>;
    getPublicAllOpportunitiesWithIds(): Promise<Array<OpportunityWithId>>;
    getPublicPlatformStats(): Promise<{
        totalInterests: bigint;
        totalSeekers: bigint;
        activeOpportunities: bigint;
        totalOpportunities: bigint;
    }>;
    getSeekerProfile(seekerId: Principal): Promise<SeekerProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    reactivateOpportunity(id: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchOpportunitiesByIndustry(industry: string): Promise<Array<Opportunity>>;
    updateOpportunity(id: bigint, opportunityUpdate: Opportunity): Promise<void>;
}
