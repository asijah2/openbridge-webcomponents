import {Colors} from '../../interfaces';
import {svg} from 'lit';

export const VerticalLine = () => {
  return svg`
      <rect width="0.25" height="256" stroke="${Colors.instrumentFrameTertiary}" class="ob-border-outline-color-stroke"/>
   `;
};
