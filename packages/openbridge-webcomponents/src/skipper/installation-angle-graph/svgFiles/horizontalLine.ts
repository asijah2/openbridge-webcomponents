import {Colors} from '../../interfaces';
import {svg} from 'lit';

export const HorizontalLine = () => {
  return svg` 
      <rect y="0.25" width="512" height="0.25" stroke="${Colors.instrumentFrameTertiary}" class="ob-border-outline-color-stroke"/>
   `;
};
