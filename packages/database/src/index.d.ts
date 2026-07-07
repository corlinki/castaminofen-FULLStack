import { PrismaClient as PrismaClientGenerated } from '../generated/client';
export declare const PrismaClient: typeof PrismaClientGenerated;
export type PrismaClient = PrismaClientGenerated;
export * from '../generated/client';
export declare enum ContentStatus {
    DRAFT = "DRAFT",
    PUBLISHED = "PUBLISHED"
}
