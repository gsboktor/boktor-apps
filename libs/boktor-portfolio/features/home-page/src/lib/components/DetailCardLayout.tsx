import { AnimatedBlurBox, Ball, InnerBlock, Size, StyledText } from '@boktor-apps/boktor-portfolio/ui/components';

type DetailCardLayoutProps = {
  logos: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export const DetailCardLayout = ({ logos, title, subtitle, children }: DetailCardLayoutProps) => {
  return (
    <AnimatedBlurBox>
      <Ball
        layoutId="b1"
        initial={{ borderRadius: '50%', right: -24, top: 12 }}
        animate={{ right: 16, transition: { duration: 0.5, type: 'spring' } }}
        exit={{ right: -24 }}
      />
      <InnerBlock style={{ flexDirection: 'row', gap: 16 }}>
        <InnerBlock style={{ flexDirection: 'column', gap: 8, height: '100%', alignSelf: 'start' }}>{logos}</InnerBlock>
        <InnerBlock style={{ flexDirection: 'column', maxWidth: 400, gap: 24 }}>
          <InnerBlock style={{ gap: 8 }}>
            <StyledText>{title}</StyledText>
            <StyledText size={Size.SM} style={{ color: '#008578' }}>
              {subtitle}
            </StyledText>
          </InnerBlock>
          {children}
        </InnerBlock>
      </InnerBlock>
    </AnimatedBlurBox>
  );
};
