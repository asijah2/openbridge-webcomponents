import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const VerticalLine = () => {
  return svg`
        <svg width="1" height="1024" viewBox="0 0 1 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="0.25" height="1024" stroke="${Colors.instrumentFrameTertiary}" class="ob-border-outline-color-stroke"/>
        </svg>
    `;
};
