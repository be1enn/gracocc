import media from '../content/review-media.json';
import {url} from './site.mjs';

export const reviewEnabled = import.meta.env.PUBLIC_GRACOCC_REVIEW === true;
export const reviewMedia = media;
export const reviewHref = file => url('assets/revision/'+file);
export const mediaEnabled = import.meta.env.GRACOCC_SITE_IMAGES === true;
export const reviewImage = file => mediaEnabled ? media.images.find(item=>item.file===file) : undefined;