import {svg} from 'lit';
import {Colors} from '../../../interfaces';

export const Orbit = () => {
  return svg`
        <svg width="575" height="162" viewBox="0 0 575 162" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 161H540M1 1L540 1" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2" stroke-linecap="square"/>
            <path d="M538.634 1.00447C543.071 0.896138 547.55 2.76065 551.819 6.64369C556.096 10.5335 560.038 16.3408 563.385 23.7796C566.73 31.2122 569.397 40.0861 571.223 49.8937C573.048 59.6994 573.992 70.2289 574 80.872C574.007 91.515 573.078 102.051 571.266 111.87C569.455 121.691 566.8 130.584 563.465 138.041C560.128 145.505 556.194 151.341 551.922 155.262C547.657 159.177 543.179 161.074 538.741 160.998" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="2" stroke-linecap="square"/>
        </svg>
    `;
};

// <svg width="575" height="162" viewBox="0 0 575 162" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M473.924 1.00473C487.027 0.88956 500.026 2.87866 512.167 6.85427C524.309 10.8299 535.346 16.7111 544.645 24.1501C553.943 31.5889 561.316 40.4349 566.35 50.17C571.382 59.9038 573.979 70.3384 574 80.8732C574.021 91.408 571.465 101.849 566.47 111.596C561.475 121.343 554.137 130.208 544.868 137.671C535.599 145.133 524.585 151.043 512.459 155.05C500.334 159.057 487.343 161.079 474.239 160.998" stroke="#0080FF" class="ob-instrument-dynamic-color-stroke" stroke-width="2" stroke-linecap="square"/>
//     <path d="M1 161H474M1 1L474 1" class="ob-instrument-dynamic-color-stroke" stroke="#0080FF" stroke-width="2" stroke-linecap="square"/>
// </svg>
