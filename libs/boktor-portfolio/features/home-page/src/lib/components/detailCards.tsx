import {
  AsurionLogo,
  AWSLogo,
  BuiltLogo,
  CSSMLogo,
  PGLogo,
  ReactLogo,
  Size,
  StyledText,
  TSLogo,
} from '@boktor-apps/boktor-portfolio/ui/components';
import { Detail } from '@boktor-apps/boktor-portfolio/ui/providers';
import { DetailCardLayout } from './DetailCardLayout';

const FullStackCard = () => {
  return (
    <DetailCardLayout
      title="Full Stack"
      subtitle="web apps / cross-platform mobile / frontend leaning"
      logos={
        <>
          <ReactLogo width={48} height={48} />
          <TSLogo width={48} height={48} />
          <AWSLogo width={48} height={48} />
          <CSSMLogo width={48} height={48} style={{ backgroundColor: 'white', borderRadius: '50%' }} />
          <PGLogo width={48} height={48} style={{ backgroundColor: 'black', borderRadius: '50%' }} />
        </>
      }
    >
      <StyledText size={Size.SM}>
        specialized in React / React Native / Typescript. infrastructure with AWS, GCP, and Heroku.
      </StyledText>
      <StyledText size={Size.SM}>styling with CSS modules & styled components.</StyledText>
      <StyledText size={Size.SM}>persistence w/ dynamoDB & postgres, on RDS and other managed providers.</StyledText>
      <StyledText size={Size.SM}>monitoring, analytics and service logging w/ Bugsnag, Dynatrace & Mixpanel</StyledText>
    </DetailCardLayout>
  );
};

const AsurionCard = () => {
  return (
    <DetailCardLayout
      title="Asurion"
      subtitle="aug 2021 - dec 2024"
      logos={<AsurionLogo width={48} height={48} style={{ borderRadius: '50%', backgroundColor: 'white' }} />}
    >
      <StyledText size={Size.SM}>building and iterating on microfrontends applications for clients (at&t, verizon, google)</StyledText>
      <StyledText size={Size.SM}>
        managing multi-app deployments w/ github actions, provisioning infra with CDK & serverless
      </StyledText>
      <StyledText size={Size.SM}>
        contributing to internal component libraries, auditing for accessibility, managing stakeholder requirements
      </StyledText>
    </DetailCardLayout>
  );
};

const BuiltCard = () => {
  return (
    <DetailCardLayout
      title="Built"
      subtitle="may 2025 - present"
      logos={
        <div
          style={{
            width: 48,
            height: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: `50%`,
            backgroundColor: 'white',
          }}
        >
          <img src={BuiltLogo} alt="Built" width={40} height={40} style={{ borderRadius: '50%', objectFit: 'contain' }} />
        </div>
      }
    >
      <StyledText size={Size.SM}>
        building onboarding and collaboration experiences for Built's CLA+ real-state and construction finance management product
      </StyledText>
      <StyledText size={Size.SM}>faciliating strong, technical culture and mentoring junior engineers</StyledText>
    </DetailCardLayout>
  );
};

export const detailCards: Record<Detail, React.ComponentType> = {
  [Detail.FS]: FullStackCard,
  [Detail.AS]: AsurionCard,
  [Detail.BUILT]: BuiltCard,
};
