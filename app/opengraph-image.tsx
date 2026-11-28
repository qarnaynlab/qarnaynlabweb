import { homeImageAlt, homeSocialImage, socialImageSize } from "./_site/social-image";

export const alt = homeImageAlt;
export const size = socialImageSize;
export const contentType = "image/png";

export default function Image() {
  return homeSocialImage();
}
