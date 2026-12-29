import { Construct } from 'constructs';

export interface EnvironmentConfig {
  environment: 'dev' | 'staging' | 'prod';
  domainName: string;
  subDomain?: string;
  hostedZoneId?: string;
  certificateArn?: string;
  basicAuthUsername?: string;
  basicAuthPassword?: string;
}

export type Context = {
  ctx: Construct;
  config: EnvironmentConfig;
};
