import { Bullet, InnerBlock, RowBlock, Size, StyledText } from '@boktor-apps/boktor-portfolio/ui/components';

export const NameHeader = () => {
  return (
    <InnerBlock style={{ gap: 8 }}>
      <RowBlock style={{ gap: 20 }}>
        <StyledText size={Size.LG}>george boktor</StyledText>
        <Bullet cta="Get to know me" />
      </RowBlock>
      <StyledText size={Size.SM}>/ ˈ b ɒ k t ɔ r / in International Phonetic Alphabet (IPA)</StyledText>
      <StyledText size={Size.SM} color="#008578">
        *( bAWK - to/h/r )
      </StyledText>
    </InnerBlock>
  );
};
