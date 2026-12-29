import { CloseComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { ChipCard, SelectionCard } from '@boktor-apps/shared/ui/cards';
import { ScrollCarousel } from '@boktor-apps/shared/ui/scroll-carousel';
import styled from 'styled-components';
import { useCategorySelection } from '../hooks/useCategorySelection';
import { DEFAULTS } from './consts';

const CardContainer = styled.div`
  width: fit-content;
`;

const SelectionsContainer = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`;

const Closed = styled(CloseComponent)`
  display: flex;
  width: 12px;
  height: 12px;
  align-items: center;
  justify-content: center;
`;

type CategoryCarouselProps = {
  categories: typeof DEFAULTS.variant1;
  marginFactor: number;
  animationDelay: number;
  selectedIds: number[];
  onSelect: (id: number) => void;
};

const CategoryCarousel = ({ categories, marginFactor, animationDelay, selectedIds, onSelect }: CategoryCarouselProps) => (
  <ScrollCarousel
    gap={12}
    direction="right"
    marginFactor={marginFactor}
    animationDelay={animationDelay}
    items={categories}
    render={(category) => (
      <CardContainer>
        <SelectionCard
          onSelection={() => onSelect(category.id)}
          label={category.label}
          toggled={selectedIds.includes(category.id)}
          selectionCardAttr={{ tabIndex: 0, style: { padding: '4px 10px' } }}
          cardColor={category.mainColor}
          labelAttr={{ style: { fontSize: 14, fontWeight: '400', letterSpacing: '-0.5px' } }}
          toggleContainerAttr={{ style: { transform: `scale(0.6)` } }}
        />
      </CardContainer>
    )}
  />
);

export const CategoryPicker = () => {
  const { selectedIds, toggleCategory } = useCategorySelection();
  const selection = { selectedIds, onSelect: toggleCategory };

  return (
    <div style={{ height: 'fit-content' }}>
      <CategoryCarousel categories={DEFAULTS.variant1} marginFactor={32} animationDelay={200} {...selection} />
      <CategoryCarousel categories={DEFAULTS.variant2} marginFactor={12} animationDelay={500} {...selection} />
      <SelectionsContainer>
        {selectedIds.map((id) => (
          <ChipCard
            key={id}
            Icon={<Closed />}
            label={DEFAULTS.variant1[id - 1].label}
            actionButtonAttr={{ style: { padding: 4 } }}
            labelAttr={{ style: { fontSize: 10 } }}
            onActionClick={() => {
              console.log('');
            }}
          />
        ))}
      </SelectionsContainer>
    </div>
  );
};
