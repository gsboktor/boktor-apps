import { useNav } from '@boktor-apps/boktor-portfolio/data-access/hooks';
import { Bullet, RowBlock, Size, StyledText, Weight } from '@boktor-apps/boktor-portfolio/ui/components';

import { PersonalDetailsContext } from '@boktor-apps/boktor-portfolio/ui/providers';
import { AnimatePresence } from 'motion/react';
import { useContext, useRef, useState } from 'react';
import { detailCards } from './components/detailCards';
import { DetailsBlock } from './components/DetailsContentBlock';
import { DetailsDivider } from './components/DetailsDivider';
import { HomePageContentBlock } from './components/HomePageContentBlock';
import { NameHeader } from './components/NameHeader';
import { WorkSummary } from './components/WorkSummary';

export const HomePage = () => {
  const { detailToShow, onHoverDetail, onResetDetail } = useContext(PersonalDetailsContext);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>();

  const { navigate } = useNav();

  const DetailCard = detailToShow && detailCards[detailToShow];

  return (
    <>
      <HomePageContentBlock
        ref={containerRef}
        initial={{ filter: 'blur(16px', opacity: 0 }}
        animate={{ filter: 'blur(0px)', opacity: 1 }}
        exit={{ filter: 'blur(16px)', opacity: 0 }}
        onAnimationComplete={() => setHeight(containerRef.current?.getBoundingClientRect().height)}
      >
        <NameHeader />
        <WorkSummary onHoverDetail={onHoverDetail} onResetDetail={onResetDetail} />
        <RowBlock style={{ height: 42 }}>
          <StyledText size={Size.SM} weight={Weight.None} style={{ marginRight: 32 }}>
            let's talk <b style={{ position: 'absolute', bottom: 9, left: 65, fontSize: 25, userSelect: 'none' }}>⟶</b>
          </StyledText>
          <Bullet cta="Contact me" handleClick={() => navigate('/contact')} />
        </RowBlock>
      </HomePageContentBlock>
      <AnimatePresence>
        {DetailCard && (
          <DetailsBlock offset={height} exit={{ filter: 'blur(16px)' }}>
            <DetailsDivider />
            <DetailCard />
          </DetailsBlock>
        )}
      </AnimatePresence>
    </>
  );
};
