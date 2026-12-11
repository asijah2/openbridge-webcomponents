import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const CurrentLeg = () => {
  return svg`
        <svg width="184" height="110" viewBox="0 0 184 110" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="183" height="109" fill="${Colors.colorCategoricalQualitative01}" fill-opacity="0.25" stroke="${Colors.containerBackdrop}" class="ob-border-outline-color-stroke" stroke-dasharray="2 2"/>
        </svg>
    `;
};
