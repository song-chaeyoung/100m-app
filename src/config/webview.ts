import Constants from 'expo-constants';

type AppEnv = 'dev' | 'stage' | 'prod';

const extra = Constants.expoConfig?.extra ?? {};
const appEnv = (extra.appEnv as AppEnv | undefined) ?? 'dev';

const urls: Record<AppEnv, string> = {
  dev: (extra.webUrlDev as string | undefined) ?? 'http://localhost:3000',
  stage: (extra.webUrlStage as string | undefined) ?? 'https://stage.example.com',
  prod: (extra.webUrlProd as string | undefined) ?? 'https://100-m.vercel.app',
};

export const WEB_APP_URL = urls[appEnv];
