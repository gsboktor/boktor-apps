import {
  AuthService,
  CognitoService,
  cognitoClientProvider,
  googleClientProvider,
  GoogleService,
} from '@boktor-apps/lio-services/data-access/lio-services-auth';
import { Module } from '@nestjs/common';
import { LioServicesAuthController } from './lio-services-auth.controller';

@Module({
  controllers: [LioServicesAuthController],
  providers: [AuthService, CognitoService, GoogleService, cognitoClientProvider, googleClientProvider],
})
export class LioServicesAuthModule {}
