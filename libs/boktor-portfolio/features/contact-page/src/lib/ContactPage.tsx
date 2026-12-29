import { HoverCard, PageHeader } from '@boktor-apps/boktor-portfolio/ui/components';
import { AnimatePresence, motion } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { TimedSensitiveItem } from './components/TimedSensitiveItem';
import { CONTACT_METHODS } from './contactMethods';
import { useShownIds } from './hooks/useShownIds';

const ContactPageContainer = styled.div`
  position: absolute;
  top: 224px;
  left: 168px;
  right: 168px;
  margin: auto;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  @media screen and (width < 1168px) {
    left: 0px;
    right: 0px;
    margin: auto;
    flex-direction: column;
  }
`;

const CardsContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 345px;
`;

const SensitiveContentContainer = styled(motion.div)<{ calcHeight?: number }>`
  min-height: ${({ calcHeight }) => (calcHeight ? `${calcHeight}px` : `100%`)};
  width: fit-content;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
  @media screen and (width < 768px) {
    min-width: 300px;
    transform: scale(0.2);
  }
`;

export const ContactPage = () => {
  const { shownIds, showId, hideId } = useShownIds();
  const containerRef = useRef<HTMLDivElement>(null);

  const [calcHeight, setCalcHeight] = useState<number>();

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    setCalcHeight(containerRef.current.getBoundingClientRect().height);
  }, []);

  return (
    <>
      <PageHeader header="contact me" subHeader="*as of april 2025" cta="Hover for details" />
      <ContactPageContainer>
        <CardsContainer ref={containerRef}>
          {CONTACT_METHODS.map(({ id, card }) => (
            <HoverCard
              addItem={showId}
              id={id}
              key={id}
              labelHeader={card.header}
              labelSubheader={card.subHeader}
              iconLabel={card.iconLabel}
            />
          ))}
        </CardsContainer>

        <AnimatePresence>
          <SensitiveContentContainer layout="position" calcHeight={calcHeight}>
            <AnimatePresence>
              {Array.from(shownIds).map((id) => {
                const method = CONTACT_METHODS.find((m) => m.id === id);

                return method ? <TimedSensitiveItem key={id} id={id} removeItem={hideId} {...method.details} /> : null;
              })}
            </AnimatePresence>
          </SensitiveContentContainer>
        </AnimatePresence>
      </ContactPageContainer>
    </>
  );
};
