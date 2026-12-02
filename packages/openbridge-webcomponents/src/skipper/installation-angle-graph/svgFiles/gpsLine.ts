import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const GpsLine = () => {
  return svg`
      <rect y="0.25" width="400" height="0.25" fill="none" stroke="${Colors.baseIndigo500}" class="ob-instrument-starboard-color-stroke" stroke-width="1"/>
   `;
};
