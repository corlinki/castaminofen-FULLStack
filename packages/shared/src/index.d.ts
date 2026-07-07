export declare const PLAYBACK_SPEEDS: readonly [0.75, 1, 1.25, 1.5, 1.75, 2];
export declare const SLEEP_TIMER_OPTIONS: readonly [5, 10, 15, 20, 30, 45, 60];
export interface AuthUser {
    id: string;
    email: string;
    name?: string | null;
    displayName?: string | null;
    role?: string;
}
export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresIn?: number;
}
export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}
export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    user: AuthUser;
}
export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: {
        code?: string;
        message?: string;
    };
    meta?: PaginationMeta;
}
export interface JwtPayload {
    sub: string;
    email: string;
    role?: string;
}
export interface StreamUrlResponse {
    url: string;
    expiresAt?: string;
    contentType?: string;
    duration?: number;
}
export declare const API_PREFIX = "/api/v1";
export declare enum ContentStatus {
    DRAFT = "DRAFT",
    PUBLISHED = "PUBLISHED"
}
export declare const SUBSCRIPTION_PLANS: {
    readonly BASIC: {
        readonly id: "basic";
        readonly name: "Basic";
        readonly price: 0;
        readonly interval: "month";
    };
    readonly PREMIUM: {
        readonly id: "premium";
        readonly name: "Premium";
        readonly price: 19900;
        readonly interval: "month";
    };
};
