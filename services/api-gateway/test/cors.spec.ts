import { Controller, Get, Module, INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { configureCors } from '../src/cors';

const request = require('supertest');

@Controller()
class HealthController {
  @Get('/health')
  health() {
    return { ok: true };
  }
}

@Module({
  controllers: [HealthController],
})
class TestModule {}

describe('CORS configuration', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [TestModule],
    }).compile();

    app = moduleRef.createNestApplication();
    configureCors(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('allows preflight requests from GitHub.dev origins', async () => {
    await request(app.getHttpServer())
      .options('/health')
      .set('Origin', 'https://example.app.github.dev')
      .set('Access-Control-Request-Method', 'GET')
      .expect(204)
      .expect('access-control-allow-origin', 'https://example.app.github.dev')
      .expect('access-control-allow-credentials', 'true');
  });
});
