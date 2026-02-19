import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// Ensuring the exported constant is always an array to prevent .find() or .filter() errors
// Exporting as a safe constant that never points to undefined
const images: ImagePlaceholder[] = data?.placeholderImages || [];

export const PlaceHolderImages = images;
