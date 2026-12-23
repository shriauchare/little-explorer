import React from 'react';
import { LearningItem } from '../../data/types';
import { ColorArt } from './ColorArt';
import { NumberArt } from './NumberArt';
import { AlphabetArt } from './AlphabetArt';
import { AnimalArt } from './AnimalArt';
import { BirdArt } from './BirdArt';
import { BodyArt } from './BodyArt';
import { VehicleArt } from './VehicleArt';

interface Props {
  item: LearningItem;
  size?: number;
}

export const ItemIllustration: React.FC<Props> = ({ item, size = 140 }) => {
  switch (item.category) {
    case 'colors':
      return <ColorArt item={item} size={size} />;
    case 'numbers':
      return <NumberArt item={item} size={size} />;
    case 'alphabet':
      return <AlphabetArt item={item} size={size} />;
    case 'animals':
      return <AnimalArt item={item} size={size} />;
    case 'birds':
      return <BirdArt item={item} size={size} />;
    case 'body':
      return <BodyArt item={item} size={size} />;
    case 'vehicles':
      return <VehicleArt item={item} size={size} />;
  }
};
