import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const Orbit = () => {
  return svg`
        <svg width="510" height="132" viewBox="0 0 510 132" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 131H463M1 1L463 1" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2" stroke-linecap="square"/>
            <path d="M463.516 1.00376C469.398 0.912193 475.25 2.49229 480.738 5.67563C486.23 8.86078 491.254 13.5916 495.507 19.6182C499.76 25.6446 503.149 32.837 505.469 40.7852C507.789 48.7328 508.99 57.2681 509 65.8962C509.01 74.5243 507.827 83.0651 505.525 91.0235C503.223 98.9824 499.849 106.19 495.609 112.237C491.369 118.283 486.355 123.037 480.87 126.247C475.389 129.456 469.54 131.063 463.658 130.998" stroke="var(--instrument-enhanced-primary-color)" stroke-width="2"/>
        </svg>
    `;
};

// <svg width="510" height="150" viewBox="0 0 510 150" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M1 131H434.885M1 1L434.885 1" stroke="#0080FF" class="ob-instrument-dynamic-color-stroke" stroke-width="2" stroke-linecap="square"/>
//     <path d="M434.58 1.00384C444.32 0.910353 453.983 2.52494 463.009 5.75222C472.036 8.97948 480.242 13.754 487.157 19.7947C494.072 25.8352 499.558 33.0209 503.304 40.9329C507.05 48.8445 508.985 57.3287 509 65.8969C509.015 74.4651 507.111 82.9546 503.394 90.8765C499.676 98.7989 494.216 106 487.323 112.06C480.43 118.12 472.241 122.917 463.227 126.17C454.212 129.422 444.555 131.064 434.814 130.998" class="ob-instrument-dynamic-color-stroke" stroke="#0080FF" stroke-width="2"/>
// </svg>
