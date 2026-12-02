import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const Military = () => {
  return svg`
        <svg width="22" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M13 8L12 10.9999L2 9L5 15H21L22 11H18L17 8H13ZM14 9H16L16.25 10H13.75L14 9Z" fill="${Colors.instrumentTickMarkSecondary}" class="ob-element-active-color-fill"/>
        </svg>
    `;
};
