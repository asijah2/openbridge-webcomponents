import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const Cruise = () => {
  return svg`
        <svg width="48" height="48" viewBox="0 0 51.5 51.5" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M7.53335 10.0001L7.03335 11H2.53761C2.10246 11 1.875 11.5174 2.16916 11.838L5.06997 16H21.07L22.07 12L21.07 10.0001L18.57 10L18.07 9.0001H17.0333L16.57 8H11.07L10.5333 9L9.03335 9.0001L8.53335 10.0001L7.53335 10.0001ZM10.0334 11.0001H12.0333V12.0001H10.0334V11.0001ZM13.0333 11.0001H15.0333V12.0001H13.0333V11.0001ZM18.0334 11.0001H16.0334V12.0001H18.0334V11.0001Z" fill="${Colors.instrumentTickMarkSecondary}" class="ob-element-active-color-fill"/>
        </svg>
    `;
};
