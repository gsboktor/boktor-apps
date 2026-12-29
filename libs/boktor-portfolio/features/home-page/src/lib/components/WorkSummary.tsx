import { HighlightedText, InnerBlock, Size, StyledText, Weight } from '@boktor-apps/boktor-portfolio/ui/components';
import { Detail, PersonalDetailsContextType } from '@boktor-apps/boktor-portfolio/ui/providers';

type WorkSummaryProps = Pick<PersonalDetailsContextType, 'onHoverDetail' | 'onResetDetail'>;

export const WorkSummary = ({ onHoverDetail, onResetDetail }: WorkSummaryProps) => {
  return (
    <InnerBlock style={{ maxWidth: 500 }}>
      <StyledText size={Size.SM} weight={Weight.None}>
        i’m a{' '}
        <HighlightedText onMouseOver={() => onHoverDetail(Detail.FS)} onMouseLeave={() => onResetDetail()}>
          full stack engineer
        </HighlightedText>
        , crafting applications that solve problems, engage users, and create clarity.
      </StyledText>
      <StyledText size={Size.SM} weight={Weight.None}>
        previously @{' '}
        <HighlightedText onMouseOver={() => onHoverDetail(Detail.AS)} onMouseLeave={() => onResetDetail()}>
          Asurion
        </HighlightedText>{' '}
        building enterprise applications for AT&T, Verzion, and Google.{' '}
      </StyledText>
      <StyledText size={Size.SM} weight={Weight.None}>
        currently @{' '}
        <HighlightedText onMouseOver={() => onHoverDetail(Detail.BUILT)} onMouseLeave={() => onResetDetail()}>
          Built
        </HighlightedText>{' '}
        developing the next generation real-estate and construction finance management platform{' '}
      </StyledText>
    </InnerBlock>
  );
};
