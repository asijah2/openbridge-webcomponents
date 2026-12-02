import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const Frame = () => {
  return svg`
        <svg width="513" height="236" viewBox="0 0 513 236" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="512" height="220" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2" stroke-linecap="square"/>
        </svg>
    `;
};
