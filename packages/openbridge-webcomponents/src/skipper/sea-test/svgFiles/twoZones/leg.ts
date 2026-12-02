import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const Leg = () => {
  return svg`
        <svg width="184" height="110" viewBox="0 0 184 110" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="183" height="109" stroke="${Colors.containerBackdrop}" class="ob-border-outline-color-stroke" stroke-dasharray="2 2"/>
        </svg>
    `;
};

// <svg width="183" height="118" viewBox="0 0 183 118" fill="none" xmlns="http://www.w3.org/2000/svg">
// <rect x="0.5" y="0.5" width="182" height="117" stroke="#999999" class="ob-border-outline-color-stroke" stroke-dasharray="2 2"/>
// </svg>
