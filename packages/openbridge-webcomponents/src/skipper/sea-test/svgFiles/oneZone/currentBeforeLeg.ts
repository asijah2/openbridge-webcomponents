import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const CurrentBeforeLeg = () => {
  return svg`
        <svg width="55" height="92" viewBox="0 0 55 92" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="54" height="91" fill="${Colors.colorCategoricalQualitative01}" fill-opacity="0.25" stroke="${Colors.containerBackdrop}" class="ob-border-outline-color-stroke" stroke-dasharray="2 2"/>
        </svg>
    `;
};
