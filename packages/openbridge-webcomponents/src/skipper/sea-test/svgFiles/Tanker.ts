import {svg} from 'lit';
import {Colors} from '../../interfaces';

export const Tanker = () => {
  return svg`
        <svg width="22" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M17 10.9999V8H21V11H22V15H5C5 13.5618 4.00718 12.9056 3.16383 12.3481C2.54118 11.9365 2 11.5788 2 11L6 11V9.5C6 9.22386 6.22386 9 6.5 9H9.5C9.77614 9 10 9.22386 10 9.5V10.9999L11 10.9999V9.5C11 9.22386 11.2239 9 11.5 9H14.5C14.7761 9 15 9.22386 15 9.5V10.9999L17 10.9999ZM18 9H20V11H18V9Z" fill="${Colors.instrumentTickMarkSecondary}" class="ob-element-active-color-fill"/>
        </svg>
    `;
};
