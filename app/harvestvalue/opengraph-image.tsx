import { hvImageAlt, hvSocialImage, socialImageSize } from "../_site/social-image";

export const alt = hvImageAlt;
export const size = socialImageSize;
export const contentType = "image/png";

export default function Image() {
  return hvSocialImage();
}
