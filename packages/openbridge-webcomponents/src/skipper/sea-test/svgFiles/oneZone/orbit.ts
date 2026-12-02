import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const Orbit = () => {
  return svg`
        <svg width="425" height="91" viewBox="0 0 425 91" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 90H356M1 1L356 1" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2" stroke-linecap="square"/>
            <path d="M355.764 1.00265C364.726 0.938057 373.614 2.0538 381.913 4.28219C390.213 6.51078 397.747 9.80492 404.086 13.9633C410.425 18.122 415.43 23.0536 418.837 28.4572C422.242 33.8572 423.986 39.6243 424 45.4301C424.014 51.2358 422.297 57.0061 418.919 62.4127C415.538 67.823 410.557 72.7647 404.238 76.9365C397.92 81.108 390.402 84.4179 382.113 86.664C373.825 88.9098 364.942 90.0443 355.98 89.9987" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2"/>
        </svg>
    `;
};
