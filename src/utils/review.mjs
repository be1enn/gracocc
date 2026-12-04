import media from '../content/review-media.json';
import {url} from './site.mjs';

export const reviewEnabled = import.meta.env.PUBLIC_GRACOCC_REVIEW === true;
export const reviewMedia = media;
export const reviewHref = file => url('assets/revision/'+file);
export const reviewImage = file => reviewEnabled ? media.images.find(item=>item.file===file) : undefined;