import {svg} from 'lit-element';
import {ObElement} from '../obElement';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import {property} from 'lit/decorators.js';
import {customElement} from '../../decorator.js';

/////////////////////////////////////////////////////////////////////
import Orbit from './svgFiles/twoZones/orbit.svg?raw';
import Frame from './svgFiles/twoZones/frame.svg?raw';

//import BoatRight from './svgFiles/twoZones/boatRight.svg';
//import BoatLeft from './svgFiles/twoZones/boatLeft.svg';

import Cruise from './svgFiles/Cruise.svg?raw';
import Tanker from './svgFiles/Tanker.svg?raw';
import Offshore from './svgFiles/Offshore.svg?raw';
import Military from './svgFiles/Military.svg?raw';

import BeforeLeg from './svgFiles/twoZones/beforeLeg.svg?raw';
import Leg from './svgFiles/twoZones/leg.svg?raw';
import AfterLeg from './svgFiles/twoZones/afterLeg.svg?raw';
import CurrentBeforeLeg from './svgFiles/twoZones/currentBeforeLeg.svg?raw';
import CurrentLeg from './svgFiles/twoZones/currentLeg.svg?raw';
import CurrentAfterLeg from './svgFiles/twoZones/currentAfterLeg.svg?raw';
/////////////////////////////////////////////////////////////////////

/**
 * Sea Test Two Zones component.
 *
 * @beta
 */
@customElement('ob-sea-test-two-zones')
export class SeaTestTwoZones extends ObElement {
  @property({type: Number}) zoneActive = 0;
  @property({type: Number}) legActive = 0;
  @property({type: Number}) distance = 0;
  @property({type: Number}) gpsDistance = 0;
  @property({type: Number}) stwDistance = 0;
  @property({type: Number}) errorRate = 0;
  @property({type: Number}) currentZoneStatus = 3;

  @property({type: String}) distanceUnit = 'NM';
  @property({type: String}) speedUnit = 'kn';

  @property({type: String}) speedZone1 = '';
  @property({type: String}) distanceForZoneOne = '';

  @property({type: String}) speedZone2 = '';
  @property({type: String}) distanceForZoneTwo = '';

  @property({type: Number}) tickOneZone1 = 0; //enum {NotDone;Good;Poor;Bad;Unknown} = {0;1;2;3;4}
  @property({type: Number}) tickTwoZone1 = 0; //enum {NotDone;Good;Poor;Bad;Unknown} = {0;1;2;3;4}

  @property({type: Number}) tickOneZone2 = 0; //enum {NotDone;Good;Poor;Bad;Unknown} = {0;1;2;3;4}
  @property({type: Number}) tickTwoZone2 = 0; //enum {NotDone;Good;Poor;Bad;Unknown} = {0;1;2;3;4}

  @property({type: Boolean}) completedCalibration = false;

  @property({type: Number}) vesselType = 0; // {0 - Cruise, 1 - Tanker, 2 - Offshore, 3 - Military}

  acceptCalibration = 0;

  hiddeBoatLeft = 'hidden';
  hiddeBoatRight = '';

  //zone1
  showBeforeLeg1Zone1 = 'hidden';
  showLeg1Zone1 = 'hidden';
  showAfterLeg1Zone1 = 'hidden';
  showBeforeLeg2Zone1 = 'hidden';
  showLeg2Zone1 = 'hidden';
  showAfterLeg2Zone1 = 'hidden';

  //zone2
  showLeg1Zone2 = 'hidden';
  showAfterLeg1Zone2 = 'hidden';
  showBeforeLeg2Zone2 = 'hidden';
  showLeg2Zone2 = 'hidden';

  //positon of ship
  leg1Ship = 51;
  leg2Ship = 18;

  protected override render(): unknown {
    if (this.zoneActive === 0) {
      this.leg1Ship = 51;
      this.leg2Ship = 18;
    } else {
      this.leg1Ship = -42;
      this.leg2Ship = 110.5;
    }

    if (this.legActive === 0) {
      this.hiddeBoatLeft = 'hidden';
      this.hiddeBoatRight = '';
    } else {
      this.hiddeBoatLeft = '';
      this.hiddeBoatRight = 'hidden';
    }

    //leg1
    if (
      this.currentZoneStatus === 0 &&
      this.zoneActive === 0 &&
      this.legActive === 0
    ) {
      this.showBeforeLeg1Zone1 = '';
      this.distance = 0;
    } else {
      this.showBeforeLeg1Zone1 = 'hidden';
    }

    if (
      (this.currentZoneStatus !== 0 &&
        this.zoneActive === 0 &&
        this.legActive === 0) ||
      (this.currentZoneStatus === 3 && this.zoneActive === 0)
    ) {
      this.showLeg1Zone1 = '';
    } else {
      this.showLeg1Zone1 = 'hidden';
    }

    if (
      this.currentZoneStatus === 0 &&
      this.zoneActive === 1 &&
      this.legActive === 0
    ) {
      this.showAfterLeg1Zone1 = '';
      this.distance = 0;
    } else {
      this.showAfterLeg1Zone1 = 'hidden';
    }

    //leg2
    if (
      this.currentZoneStatus === 0 &&
      this.zoneActive === 0 &&
      this.legActive === 1
    ) {
      this.showBeforeLeg2Zone1 = '';
      this.distance = 0;
    } else {
      this.showBeforeLeg2Zone1 = 'hidden';
    }

    if (
      (this.currentZoneStatus !== 0 &&
        this.zoneActive === 0 &&
        this.legActive === 1 &&
        !this.completedCalibration) ||
      (this.currentZoneStatus === 3 && this.zoneActive === 0)
    ) {
      this.showLeg2Zone1 = '';
    } else {
      this.showLeg2Zone1 = 'hidden';
    }

    if (
      this.currentZoneStatus === 0 &&
      this.zoneActive === 0 &&
      this.legActive === 1 &&
      this.completedCalibration
    ) {
      this.showAfterLeg2Zone1 = '';
      this.distance = 0;
    } else {
      this.showAfterLeg2Zone1 = 'hidden';
    }

    //zone2

    //leg1
    if (
      (this.currentZoneStatus !== 0 &&
        this.zoneActive === 1 &&
        this.legActive === 0) ||
      (this.currentZoneStatus === 3 && this.zoneActive === 1)
    ) {
      this.showLeg1Zone2 = '';
    } else {
      this.showLeg1Zone2 = 'hidden';
    }

    if (
      this.currentZoneStatus === 0 &&
      this.zoneActive === 1 &&
      this.legActive === 1
    ) {
      this.showAfterLeg1Zone2 = '';
      this.distance = 0;
    } else {
      this.showAfterLeg1Zone2 = 'hidden';
    }

    //leg2
    if (
      this.currentZoneStatus === 0 &&
      this.zoneActive === 1 &&
      this.legActive === 1
    ) {
      this.showBeforeLeg2Zone2 = '';
      this.distance = 0;
    } else {
      this.showBeforeLeg2Zone2 = 'hidden';
    }

    if (
      (this.currentZoneStatus !== 0 &&
        this.zoneActive === 1 &&
        this.legActive === 1) ||
      (this.currentZoneStatus === 3 && this.zoneActive === 1)
    ) {
      this.showLeg2Zone2 = '';
    } else {
      this.showLeg2Zone2 = 'hidden';
    }

    if (this.completedCalibration) {
      this.acceptCalibration = -74;
      this.showAfterLeg2Zone1 = '';
      this.showBeforeLeg2Zone1 = 'hidden';
    } else {
      this.acceptCalibration = 0;
    }

    return svg`
            <svg viewBox="-206 -84 560 266" class="ob-element-active-color-fill" transform="scale(1, 0.8)">
                <g>
                    <text class="ob-font-ui-label" x="-56.5" y="0">${this.distanceForZoneOne} ${this.distanceUnit}</text>
                    <text class="ob-font-ui-label" x="-56.5" y="15">${this.speedZone1} ${this.speedUnit}</text>
                    <g style="visibility:${!this.showBeforeLeg1Zone1}">
                        <svg x="-182" y="-66" width="50" height="121">
                            ${unsafeSVG(BeforeLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg1Zone1}">
                        <svg x="-182" y="-66" width="50" height="121">
                            ${unsafeSVG(CurrentBeforeLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showLeg1Zone1}">
                        <svg x="-133" y="-66" width="183" height="121">
                            ${unsafeSVG(Leg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg1Zone1}">
                        <svg x="-133" y="-66" width="183" height="121">
                            ${unsafeSVG(CurrentLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showAfterLeg1Zone1}">
                        <svg x="50" y="-66" width="51" height="121">
                            ${unsafeSVG(AfterLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showAfterLeg1Zone1}">
                        <svg x="50" y="-66" width="51" height="121">
                            ${unsafeSVG(CurrentAfterLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showBeforeLeg2Zone1}">
                        <svg x="50" y="43" width="50" height="121">
                            ${unsafeSVG(BeforeLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg2Zone1}">
                        <svg x="50" y="43" width="50" height="121">
                            ${unsafeSVG(CurrentBeforeLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showLeg2Zone1}">
                        <svg x="-133" y="43" width="183" height="121">
                            ${unsafeSVG(Leg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg2Zone1}">
                        <svg x="-133" y="43" width="183" height="121">
                            ${unsafeSVG(CurrentLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showAfterLeg2Zone1}">
                        <svg x="-182" y="43" width="50" height="121">
                            ${unsafeSVG(AfterLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showAfterLeg2Zone1}">
                        <svg x="-182" y="43" width="50" height="121">
                            ${unsafeSVG(CurrentAfterLeg)}
                        </svg>
                    </g>
                    <g>
                        <svg x="32" y="28" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickOneZone1 === 0
                                ? 'var(--instrument-tick-mark-tertiary-color)'
                                : this.tickOneZone1 === 1
                                  ? 'var(--alert-running-color)'
                                  : this.tickOneZone1 === 2
                                    ? 'var(--alert-warning-color)'
                                    : this.tickOneZone1 === 3
                                      ? 'var(--alert-alarm-color)'
                                      : this.tickOneZone1 === 4
                                        ? 'var(--instrument-enhanced-primary-color)'
                                        : '--instrument-enhanced-primary-color'
                            }"
                            />
                        </svg>
                    </g>
                    <g>
                        <svg x="32" y="138" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickTwoZone1 === 0
                                ? 'var(--instrument-tick-mark-tertiary-color)'
                                : this.tickTwoZone1 === 1
                                  ? 'var(--alert-running-color)'
                                  : this.tickTwoZone1 === 2
                                    ? 'var(--alert-warning-color)'
                                    : this.tickTwoZone1 === 3
                                      ? 'var(--alert-alarm-color)'
                                      : this.tickTwoZone1 === 4
                                        ? 'var(--instrument-enhanced-primary-color)'
                                        : '--instrument-enhanced-primary-color'
                            }"
                            />
                        </svg>
                    </g>

                    <!--Zone2/////////////////////////////////////////////////////////////////////////////////////////-->
                    <text class="ob-font-ui-label" x="176.5" y="0">${this.distanceForZoneTwo} ${this.distanceUnit}</text>
                    <text class="ob-font-ui-label" x="176.5" y="15">${this.speedZone2} ${this.speedUnit}</text>
                    <g style="visibility:${!this.showLeg1Zone2}">
                        <svg x="99" y="-66" width="183" height="92">
                            ${unsafeSVG(Leg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg1Zone2}">
                        <svg x="99" y="-66" width="183" height="121">
                            ${unsafeSVG(CurrentLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showAfterLeg1Zone2}">
                        <svg x="281" y="-66" width="50" height="121">
                            ${unsafeSVG(AfterLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showAfterLeg1Zone2}">
                        <svg x="281" y="-66" width="50" height="121">
                            ${unsafeSVG(CurrentAfterLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showBeforeLeg2Zone2}">
                        <svg x="281" y="43" width="50" height="121">
                            ${unsafeSVG(BeforeLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg2Zone2}">
                        <svg x="281" y="43" width="50" height="121">
                            ${unsafeSVG(CurrentBeforeLeg)}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showLeg2Zone2}">
                        <svg x="99" y="43" width="183" height="121">
                            ${unsafeSVG(Leg)}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg2Zone2}">
                        <svg x="99" y="43" width="183" height="121">
                            ${unsafeSVG(CurrentLeg)}
                        </svg>
                    </g>

                    <g>
                        <svg x="262" y="28" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickOneZone2 === 0
                                ? 'var(--instrument-tick-mark-tertiary-color)'
                                : this.tickOneZone2 === 1
                                  ? 'var(--alert-running-color)'
                                  : this.tickOneZone2 === 2
                                    ? 'var(--alert-warning-color)'
                                    : this.tickOneZone2 === 3
                                      ? 'var(--alert-alarm-color)'
                                      : this.tickOneZone2 === 4
                                        ? 'var(--instrument-enhanced-primary-color)'
                                        : '--instrument-enhanced-primary-color'
                            }"
                            />
                        </svg>
                    </g>
                    <g>
                        <svg x="262" y="138" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickTwoZone2 === 0
                                ? 'var(--instrument-tick-mark-tertiary-color)'
                                : this.tickTwoZone2 === 1
                                  ? 'var(--alert-running-color)'
                                  : this.tickTwoZone2 === 2
                                    ? 'var(--alert-warning-color)'
                                    : this.tickTwoZone2 === 3
                                      ? 'var(--alert-alarm-color)'
                                      : this.tickTwoZone2 === 4
                                        ? 'var(--instrument-enhanced-primary-color)'
                                        : '--instrument-enhanced-primary-color'
                            }"
                            />
                        </svg>
                    </g>
                    
                </g>

                <g>
                    <svg x="-182" y="-21.5" width="512" height="261">
                        ${unsafeSVG(Orbit)}
                    </svg>
                </g>

                <g>
                    <svg x="-182" y="-67" width="513" height="261">
                        ${unsafeSVG(Frame)}
                    </svg>
                </g>

                <g style="visibility:${this.hiddeBoatRight}" transform="scale(-2.5, 2.5)">
                    <svg x="${-this.distance * 0.73 + this.leg1Ship}" y="-24" width="48" height="48">
                        ${
                          this.vesselType === 0
                            ? unsafeSVG(Cruise) // Cruise
                            : this.vesselType === 1
                              ? unsafeSVG(Tanker)
                              : this.vesselType === 2
                                ? unsafeSVG(Offshore)
                                : this.vesselType === 3
                                  ? unsafeSVG(Military)
                                  : unsafeSVG(Cruise)
                        } // Cruise}
                    </svg>
                </g>

                <g style="visibility:${this.hiddeBoatLeft}" transform="scale(2.5, 2.5)">
                    <svg x="${this.completedCalibration ? this.acceptCalibration : -this.distance * 0.73 + this.leg2Ship}" y="28" width="48" height="48">
                        ${
                          this.vesselType === 0
                            ? unsafeSVG(Cruise) // Cruise
                            : this.vesselType === 1
                              ? unsafeSVG(Tanker)
                              : this.vesselType === 2
                                ? unsafeSVG(Offshore)
                                : this.vesselType === 3
                                  ? unsafeSVG(Military)
                                  : unsafeSVG(Cruise)
                        } // Cruise}
                    </svg>
                </g>
                </g>
                    <text x="75" y="175"  height="42" text-anchor="middle" style="font-weight: bold;"
                        class="ob-instrument-enhanced-primary-color-fill ob-font-ui-label">
                        ${'DISTANCES (NM): GPS '} ${this.gpsDistance}, STW ${this.stwDistance} (${this.errorRate}%)
                    </text>
                <g>
            </svg>`;
  }
}
