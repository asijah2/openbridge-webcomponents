import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const Frame = () => {
  return svg`
        <svg width="578" height="256" viewBox="0 0 578 256" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="577" height="250" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2" stroke-linecap="square"/>
        </svg>
    `;
};
