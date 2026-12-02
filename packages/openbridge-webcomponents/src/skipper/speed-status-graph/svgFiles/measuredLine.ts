import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const MeasuredLine = () => {
  return svg`
        <svg width="1" height="512" viewBox="0 0 1 512" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="0.25" height="512" fill="none" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2" stroke-dasharray="5,5"/>
        </svg>
    `;
};
