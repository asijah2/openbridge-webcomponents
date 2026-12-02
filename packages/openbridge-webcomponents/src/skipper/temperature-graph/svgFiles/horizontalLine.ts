import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const HorizontalLine = () => {
  return svg`
        <svg width="1024" height="1" viewBox="0 0 1024 1" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="1024" height="1" stroke="${Colors.instrumentFrameTertiary}" class="ob-border-outline-color-stroke"/>
        </svg>
    `;
};
