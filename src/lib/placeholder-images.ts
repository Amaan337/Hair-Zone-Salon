import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// Ensuring the exported constant is always an array to prevent .find() or .filter() errors
export const PlaceHolderImages: ImagePlaceholder[] = data?.placeholderImages || [];
