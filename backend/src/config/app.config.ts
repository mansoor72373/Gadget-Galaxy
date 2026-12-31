export interface AppConfig {
  port: number;
  frontendUrl: string;
}

export const appConfig: AppConfig = {
  port: Number(process.env.PORT || 3001),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
};
