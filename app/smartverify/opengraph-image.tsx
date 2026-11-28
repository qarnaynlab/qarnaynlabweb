import { socialImageSize, svImageAlt, svSocialImage } from "../_site/social-image";

export const alt = svImageAlt;
export const size = socialImageSize;
export const contentType = "image/png";

export default function Image() {
  return svSocialImage();
}
