import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const Frame = () => {
  return svg`
        <svg width="427" height="183" viewBox="0 0 427 183" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="426" height="182" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2" stroke-linecap="square"/>
        </svg>
    `;
};

// <svg width="427" height="183" viewBox="0 0 427 183" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <rect x="0.5" y="0.5" width="426" height="182" stroke="#E5E5E5" fill="ob-element-active-color-fill" class="ob-border-outline-color-stroke"/>
// </svg>
