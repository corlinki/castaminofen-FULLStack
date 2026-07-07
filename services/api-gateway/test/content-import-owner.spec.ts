import { ContentStatus } from '@castaminofen/database';
import { ContentService } from '../src/modules/content/content.service';
import { PrismaService } from '../src/common/prisma/prisma.service';
import { RedisService } from '../src/common/redis/redis.service';

describe('ContentService imported podcast ownership', () => {
  const prisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    creatorProfile: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    content: {
      create: jest.fn(),
    },
  };

  let service: ContentService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ContentService(prisma as unknown as PrismaService, {} as RedisService);
  });

  it('creates a creator account and attaches imported podcast content to it', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    prisma.creatorProfile.findUnique.mockResolvedValue(null);
    prisma.user.create.mockResolvedValue({
      id: 'user-imported',
      email: 'owner@example.com',
      displayName: 'My Podcast',
      role: 'CREATOR',
      creatorProfile: { id: 'creator-imported', slug: 'my-podcast' },
    });
    prisma.content.create.mockResolvedValue({
      id: 'content-imported',
      creatorId: 'creator-imported',
      title: 'My Podcast',
      slug: 'my-podcast-123',
      type: 'PODCAST',
      status: ContentStatus.PUBLISHED,
    });

    const created = await service.createImportedPodcastContent({
      title: 'My Podcast',
      description: 'Imported from RSS',
      owner: {
        displayName: 'My Podcast',
        email: 'owner@example.com',
        slug: 'My Podcast',
        bio: 'Imported from RSS feed',
      },
      type: 'PODCAST',
    });

    expect(prisma.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          email: 'owner@example.com',
          displayName: 'My Podcast',
          role: 'CREATOR',
          creatorProfile: {
            create: expect.objectContaining({
              slug: 'my-podcast',
              bio: 'Imported from RSS feed',
            }),
          },
        }),
      }),
    );
    expect(prisma.content.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          creatorId: 'creator-imported',
          title: 'My Podcast',
          status: ContentStatus.PUBLISHED,
        }),
      }),
    );
    expect(created).toEqual(
      expect.objectContaining({
        id: 'content-imported',
        creatorId: 'creator-imported',
      }),
    );
  });
});
