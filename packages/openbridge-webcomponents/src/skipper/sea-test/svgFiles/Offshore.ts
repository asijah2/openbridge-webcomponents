import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const Offshore = () => {
  return svg`
        <svg width="24" height="24" viewBox="0 0 25.5 25.5" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.03662 10.9999L6.03662 9L5.53662 8H9.03662L11.0366 12H22.0366L21.0366 16H5.03662C5.03662 15 2.03662 12.5 2.03662 11L5.03662 10.9999Z" fill="${Colors.instrumentTickMarkSecondary}" class="ob-element-active-color-fill"/>
        </svg>`;
};
