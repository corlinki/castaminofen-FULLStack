jest.mock('expo-constants', () => ({
  __esModule: true,
  default: {
    expoGoConfig: {},
    expoConfig: { extra: {} },
    manifest: {},
  },
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'web' },
}));

describe('resolveApiUrl', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
    delete process.env.EXPO_PUBLIC_API_URL;
    delete process.env.EXPO_PUBLIC_API_PORT;

    Object.defineProperty(global, 'window', {
      value: {
        location: {
          protocol: 'https:',
          hostname: 'example.app.github.dev',
        },
      },
      configurable: true,
    });
  });

  afterEach(() => {
    process.env = originalEnv;
    const globalWithWindow = global as typeof globalThis & { window?: unknown };
    globalWithWindow.window = undefined;
  });

  it('uses https for web hosts when the current page is served over https', () => {
    const { resolveApiUrl } = require('./apiUrl');

    expect(resolveApiUrl()).toBe('https://example.app.github.dev:3000/api/v1');
  });
});
