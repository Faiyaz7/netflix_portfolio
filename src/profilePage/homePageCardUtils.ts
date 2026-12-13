import { HomePageCard } from '../types';

export type CompleteHomePageCard = HomePageCard & {
  title: string;
  destinationPath: string;
  image: { url: string };
};

export const isCompleteHomePageCard = (
  card: HomePageCard,
): card is CompleteHomePageCard =>
  Boolean(
    card.title &&
      card.destinationPath?.startsWith('/') &&
      !card.destinationPath.startsWith('//') &&
      card.image?.url,
  );
