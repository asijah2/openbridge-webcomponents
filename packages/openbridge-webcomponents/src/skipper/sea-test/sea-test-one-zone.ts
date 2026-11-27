import {svg, LitElement} from 'lit-element';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
//import {ObElement} from '../obElement';
import {property} from 'lit/decorators.js';
import {customElement} from '../../decorator.js';
import { Colors } from '../interfaces.js';

//import BoatRight from './svgFiles/oneZone/boatRight.svg';
//import BoatLeft from './svgFiles/oneZone/boatLeft.svg';

import Cruise from './svgFiles/Cruise.svg?raw';
import Tanker from './svgFiles/Tanker.svg?raw';
import Offshore from './svgFiles/Offshore.svg?raw';
import Military from './svgFiles/Military.svg?raw';

/////////////////////////////////////////////////////////////////////
import Orbit from './svgFiles/oneZone/orbit.svg?raw';
import Frame from './svgFiles/oneZone/frame.svg?raw';

import BeforeLeg from './svgFiles/oneZone/beforeLeg.svg?raw';
import Leg from './svgFiles/oneZone/leg.svg?raw';
import AfterLeg from './svgFiles/oneZone/afterLeg.svg?raw';
import CurrentBeforeLeg from './svgFiles/oneZone/currentBeforeLeg.svg?raw';
import CurrentLeg from './svgFiles/oneZone/currentLeg.svg?raw';
import CurrentAfterLeg from './svgFiles/oneZone/currentAfterLeg.svg?raw';
/////////////////////////////////////////////////////////////////////

/**
 * Sea Test One Zone component.
 *
 * @beta
 */
@customElement('ob-sea-test-one-zone')
export class SeaTestOneZone extends LitElement {
  @property({type: Number}) distance = 0;
  @property({type: Number}) gpsDistance = 0;
  @property({type: Number}) stwDistance = 0;
  @property({type: Number}) errorRate = 0;

  @property({type: Number}) currentZoneStatus = 3;
  @property({type: Number}) legActive = 0;
  @property({type: Boolean}) completedCalibration = false;

  @property({type: String}) distanceUnit = 'NM';
  @property({type: String}) speedUnit = 'kn';

  @property({type: String}) speed = '';
  @property({type: String}) zoneDistance = '';

  @property({type: Number}) tickOne = 0; //enum {NotDone;Good;Poor;Bad;Unknown} = {0;1;2;3;4}
  @property({type: Number}) tickTwo = 0; //enum {NotDone;Good;Poor;Bad;Unknown} = {0;1;2;3;4}

  @property({type: Number}) vesselType = 0; // {0 - Cruise, 1 - Tanker, 2 - Offshore, 3 - Military}

  hiddeBoatLeft = 'hidden';
  hiddeBoatRight = '';

  showBeforeLeg1 = 'hidden';
  showLeg1 = 'hidden';
  showAfterLeg1 = 'hidden';
  showBeforeLeg2 = 'hidden';
  showLeg2 = 'hidden';
  showAfterLeg2 = 'hidden';

  acceptCalibration = 0;

  protected override render(): unknown {
    if (this.legActive === 0) {
      this.hiddeBoatRight = '';
      this.hiddeBoatLeft = 'hidden';
    } else {
      this.hiddeBoatRight = 'hidden';
      this.hiddeBoatLeft = '';
    }

    //leg1
    if (this.currentZoneStatus === 0 && this.legActive === 0) {
      this.showBeforeLeg1 = '';
      this.distance = 0;
    } else {
      this.showBeforeLeg1 = 'hidden';
    }

    if (
      (this.currentZoneStatus !== 0 && this.legActive === 0) ||
      this.currentZoneStatus === 3
    ) {
      this.showLeg1 = '';
    } else {
      this.showLeg1 = 'hidden';
    }

    //leg2
    if (this.currentZoneStatus === 0 && this.legActive === 1) {
      this.showBeforeLeg2 = '';
      this.showAfterLeg1 = '';
      this.distance = 0;
    } else {
      this.showBeforeLeg2 = 'hidden';
      this.showAfterLeg1 = 'hidden';
    }

    if (
      (this.currentZoneStatus !== 0 && this.legActive === 1) ||
      this.currentZoneStatus === 3
    ) {
      this.showLeg2 = '';
    } else {
      this.showLeg2 = 'hidden';
    }

    //TODO
    if (this.completedCalibration) {
      this.acceptCalibration = -66.5;
      this.showLeg2 = 'hidden';
      this.showAfterLeg2 = '';
      //todo check this
      this.showAfterLeg1 = 'hidden';
      this.showBeforeLeg2 = 'hidden';
    } else {
      this.showAfterLeg2 = 'hidden';
      this.acceptCalibration = 0;
    }

    return svg`
            <svg viewBox="-206 -84 480 221" class="ob-element-active-color-fill" transform="scale(1, 0.8)">
                <g>
                    <text class="ob-font-ui-label" y="0">
                        <tspan fill="${Colors.instrumentRegularSecondary}">${this.zoneDistance}</tspan>
                        <tspan fill="${Colors.instrumentTickMarkLabelSecondary}">${this.distanceUnit}</tspan>
                    </text>
                    <text fill='red' class="ob-font-ui-label" y="15">
                        <tspan fill="${Colors.instrumentRegularSecondary}">${this.speed}</tspan>
                        <tspan fill="${Colors.instrumentTickMarkLabelSecondary}">${this.speedUnit}</tspan>
                    </text>
                    <g style="visibility:${!this.showBeforeLeg1}" transform="scale(-1, 1)">
                        <svg x="237" y="-67" width="55" height="92">
                            ${unsafeSVG(BeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg1}" transform="scale(-1, 1)">
                        <svg x="127" y="-67" width="55" height="92">
                            ${unsafeSVG(CurrentBeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                        .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showLeg1}">
                        <svg x="-128" y="-67" width="319" height="92">
                            ${unsafeSVG(Leg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg1}">
                        <svg x="-128" y="-67" width="319" height="92">
                            ${unsafeSVG(CurrentLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                  .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    
                    <g style="visibility:${this.showAfterLeg1}" transform="scale(-1, 1)">
                        <svg x="-245" y="-67" width="55" height="92">
                            ${unsafeSVG(CurrentAfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                       .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showBeforeLeg2}">
                        <svg x="190" y="24" width="55" height="92">
                            ${unsafeSVG(BeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg2}">
                        <svg x="190" y="24" width="55" height="92">
                            ${unsafeSVG(CurrentBeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                        .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    
                    <g style="visibility:${this.showLeg2}" transform="scale(-1, 1)">
                        <svg x="-191" y="24" width="319" height="92">
                            ${unsafeSVG(CurrentLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                  .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showAfterLeg2}">
                        <svg x="-182" y="24" width="55" height="92">
                            ${unsafeSVG(AfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showAfterLeg2}">
                        <svg x="-182" y="24" width="55" height="92">
                            ${unsafeSVG(CurrentAfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                       .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g>
                        <svg x="170" y="8" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickOne === 0
                                ? Colors.instrumentTickmarkTertiary
                                : this.tickOne === 1
                                  ? Colors.alertRunningColor
                                  : this.tickOne === 2
                                    ? Colors.alertWarningColor
                                    : this.tickOne === 3
                                      ? Colors.alertAlarmColor
                                      : this.tickOne === 4
                                        ? Colors.instrumentEnhancedPrimary
                                        : Colors.instrumentEnhancedPrimary
                            }"
                            />
                        </svg>
                    </g>
                    <g>
                        <svg x="170" y="98" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickTwo === 0
                                ? Colors.instrumentTickmarkTertiary
                                : this.tickTwo === 1
                                  ? Colors.alertRunningColor
                                  : this.tickTwo === 2
                                    ? Colors.alertWarningColor
                                    : this.tickTwo === 3
                                      ? Colors.alertAlarmColor
                                      : this.tickTwo === 4
                                        ? Colors.instrumentEnhancedPrimary
                                        : Colors.instrumentEnhancedPrimary
                            }"
                            />
                        </svg>
                    </g>
                </g>

                <g>
                    <svg x="-182" y="-21.5" width="427" height="261">
                        ${unsafeSVG(Orbit.replaceAll('stroke="var(--instrument-enhanced-primary-color)"', `stroke="${Colors.instrumentEnhancedPrimary}"`))}
                    </svg>
                </g>

                <g style="visibility:${this.hiddeBoatRight}" transform="scale(-2.8, 2.5)">
                    <svg x="${-this.distance * 1.133 + 43.5}" y="-24" width="48" height="48">
                        ${
                          this.vesselType === 0
                            ? unsafeSVG(Cruise.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`)) // Cruise
                            : this.vesselType === 1
                              ? unsafeSVG(Tanker.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`))
                              : this.vesselType === 2
                                ? unsafeSVG(Offshore.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`))
                                : this.vesselType === 3
                                  ? unsafeSVG(Military.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`))
                                  : unsafeSVG(Cruise.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`))
                        } // Cruise}
                    </svg>
                </g>

                <g style="visibility:${this.hiddeBoatLeft}" transform="scale(2.8, 2.5)">
                    <svg x="${this.completedCalibration ? this.acceptCalibration : -this.distance * 1.133 + 66}" y="11.5" width="48" height="48">
                        ${
                          this.vesselType === 0
                            ? unsafeSVG(Cruise.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`)) // Cruise
                            : this.vesselType === 1
                              ? unsafeSVG(Tanker.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`))
                              : this.vesselType === 2
                                ? unsafeSVG(Offshore.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`))
                                : this.vesselType === 3
                                  ? unsafeSVG(Military.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`))
                                  : unsafeSVG(Cruise.replace('fill="#1A1A1A"', `fill="${Colors.instrumentTickMarkSecondary}"`))
                        } // Cruise}
                    </svg>
                </g>

                <g>
                    <svg x="-182" y="-67" width="427" height="261">
                        ${unsafeSVG(Frame.replace('stroke="var(--instrument-enhanced-primary-color)"', `stroke="${Colors.instrumentEnhancedPrimary}"`))}
                    </svg>
                </g>

                </g>
                    <text x="30" y="135"  height="42" text-anchor="middle" style="font-weight: bold;"
                            fill="${Colors.instrumentRegularSecondary}"
                            class="ob-instrument-enhanced-primary-color-fill ob-font-ui-label">
                        ${'DISTANCES (NM): GPS '} ${this.gpsDistance}, STW ${this.stwDistance} (${this.errorRate}%)
                    </text>
                <g>

            </svg>`;
  }
}

/*
<g style="visibility:${this.hiddeBoatRight}">
    <svg x="${this.distance * 2.8 - 155}" y="-64" width="48" height="48">
        ${this.vesselType === 0 ? BoatRight : // Cruise
            this.vesselType === 1 ? Tanker :
            this.vesselType === 2 ? Offshore :
            this.vesselType === 3 ? Military : BoatRight} // Cruise}
    </svg>
</g>

<g style="visibility:${this.hiddeBoatLeft}" transform="scale(-1, 1)">
    <svg x="${this.completedCalibration ? this.acceptCalibration : this.distance * 2.8 - 217.5}" y="25" width="48" height="48">
        ${this.vesselType === 0 ? BoatRight : // Cruise
            this.vesselType === 1 ? Tanker :
            this.vesselType === 2 ? Offshore :
            this.vesselType === 3 ? Military : BoatLeft} // Cruise}
    </svg>
</g>
*/

/*
    <g style="visibility:${this.hiddeBoatRight}">
        <svg x="${this.distance * 2.8 - 155}" y="-64" width="48" height="48">
            ${this.vesselType === 0 ? BoatRight : // Cruise
                this.vesselType === 1 ? Tanker :
                this.vesselType === 2 ? Offshore :
                this.vesselType === 3 ? Military : BoatRight} // Cruise}
        </svg>
    </g>

    <g style="visibility:${this.hiddeBoatLeft}">
        <svg x="${this.completedCalibration ? this.acceptCalibration : -this.distance * 2.8 + 170}" y="25" width="48" height="48">
            ${this.vesselType === 0 ? BoatLeft : // Cruise
                this.vesselType === 1 ? Tanker :
                this.vesselType === 2 ? Offshore :
                this.vesselType === 3 ? Military : BoatLeft} // Cruise}
        </svg>
    </g>         
*/
