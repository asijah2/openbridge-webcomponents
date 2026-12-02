import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const GpsLine = () => {
  return svg`
        <svg width="512" height="1" viewBox="0 0 512 1" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.25" width="0.25" height="512" transform="rotate(-90 0 0.25)" fill="none" stroke="${Colors.colorPrimitiveRunning}" class="ob-instrument-starboard-color-stroke" stroke-width="2"/>
        </svg>
    `;
};
