import {svg, LitElement} from 'lit-element';
//import {ObElement} from '../obElement';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import {property} from 'lit/decorators.js';
import {customElement} from '../../decorator.js';
import { Colors } from '../interfaces.js';
//import BoatRight from './svgFiles/threeZones/boatRight.svg';
//import BoatLeft from './svgFiles/threeZones/boatLeft.svg';

import Cruise from './svgFiles/Cruise.svg?raw';
import Tanker from './svgFiles/Tanker.svg?raw';
import Offshore from './svgFiles/Offshore.svg?raw';
import Military from './svgFiles/Military.svg?raw';

/////////////////////////////////////////////////////////////////////
import Orbit from './svgFiles/threeZones/orbit.svg?raw';
import Frame from './svgFiles/threeZones/frame.svg?raw';

import BeforeLeg from './svgFiles/threeZones/beforeLeg.svg?raw';
import Leg from './svgFiles/threeZones/leg.svg?raw';
import AfterLeg from './svgFiles/threeZones/afterLeg.svg?raw';
import CurrentBeforeLeg from './svgFiles/threeZones/currentBeforeLeg.svg?raw';
import CurrentLeg from './svgFiles/threeZones/currentLeg.svg?raw';
import CurrentAfterLeg from './svgFiles/threeZones/currentAfterLeg.svg?raw';
/////////////////////////////////////////////////////////////////////

/**
 * Sea Test Three Zones component.
 *
 * @beta
 */
@customElement('ob-sea-test-three-zones')
export class SeaTestThreeZones extends LitElement {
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

  @property({type: String}) speedZone3 = '';
  @property({type: String}) distanceForZoneThree = '';

  @property({type: Number}) tickOneZone1 = 0;
  @property({type: Number}) tickTwoZone1 = 0;

  @property({type: Number}) tickOneZone2 = 0;
  @property({type: Number}) tickTwoZone2 = 0;

  @property({type: Number}) tickOneZone3 = 0;
  @property({type: Number}) tickTwoZone3 = 0;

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

  //zone3
  showLeg1Zone3 = 'hidden';
  showAfterLeg1Zone3 = 'hidden';
  showBeforeLeg2Zone3 = 'hidden';
  showLeg2Zone3 = 'hidden';

  //positon of ship
  leg1Ship = 76.5;
  leg2Ship = 45;

  protected override render(): unknown {
    if (this.zoneActive === 0) {
      this.leg1Ship = 76.5;
      this.leg2Ship = -2.5;
    } else if (this.zoneActive === 1) {
      this.leg1Ship = -21;
      this.leg2Ship = 94.5;
    } else if (this.zoneActive === 2) {
      this.leg1Ship = -118.5;
      this.leg2Ship = 191.5;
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
      this.zoneActive === 2 &&
      this.legActive === 0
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

    //zone3
    //leg1
    if (
      (this.currentZoneStatus !== 0 &&
        this.zoneActive === 2 &&
        this.legActive === 0) ||
      (this.currentZoneStatus === 3 && this.zoneActive === 2)
    ) {
      this.showLeg1Zone3 = '';
    } else {
      this.showLeg1Zone3 = 'hidden';
    }

    if (
      this.currentZoneStatus === 0 &&
      this.zoneActive === 2 &&
      this.legActive === 1
    ) {
      this.showAfterLeg1Zone3 = '';
      this.distance = 0;
    } else {
      this.showAfterLeg1Zone3 = 'hidden';
    }

    //leg2
    if (
      this.currentZoneStatus === 0 &&
      this.zoneActive === 2 &&
      this.legActive === 1
    ) {
      this.showBeforeLeg2Zone3 = '';
      this.distance = 0;
    } else {
      this.showBeforeLeg2Zone3 = 'hidden';
    }

    if (
      (this.currentZoneStatus !== 0 &&
        this.zoneActive === 2 &&
        this.legActive === 1) ||
      (this.currentZoneStatus === 3 && this.zoneActive === 2)
    ) {
      this.showLeg2Zone3 = '';
    } else {
      this.showLeg2Zone3 = 'hidden';
    }

    if (this.completedCalibration) {
      this.acceptCalibration = -99.5; // 180;
      this.showAfterLeg2Zone1 = '';
      this.showBeforeLeg2Zone1 = 'hidden';
    } else {
      this.acceptCalibration = 0;
    }

    return svg`
            <svg viewBox="-206 -84 632 296" class="ob-element-active-color-fill" transform="scale(1, 0.8)">
                <g>
                    <text class="ob-font-ui-label" x="-86.5" y="0">
                      <tspan fill="${Colors.instrumentRegularSecondary}">${this.distanceForZoneOne}</tspan>
                      <tspan fill="${Colors.instrumentTickMarkLabelSecondary}">${this.distanceUnit}</tspan>
                    </text>
                    <text class="ob-font-ui-label" x="-86.5" y="15">
                      <tspan fill="${Colors.instrumentRegularSecondary}">${this.speedZone1}</tspan>
                      <tspan fill="${Colors.instrumentTickMarkLabelSecondary}">${this.speedUnit}</tspan>
                    </text>
                    <g style="visibility:${!this.showBeforeLeg1Zone1}">
                        <svg x="-182" y="-67" width="38" height="125">
                            ${unsafeSVG(BeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg1Zone1}">
                        <svg x="-182" y="-67" width="38" height="125">
                            ${unsafeSVG(CurrentBeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                        .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showLeg1Zone1}">
                        <svg x="-145" y="-67" width="144" height="125">
                            ${unsafeSVG(Leg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg1Zone1}">
                        <svg x="-145" y="-67" width="144" height="125">
                            ${unsafeSVG(CurrentLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                  .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showAfterLeg1Zone1}">
                        <svg x="-2" y="-67" width="51" height="125">
                            ${unsafeSVG(AfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showAfterLeg1Zone1}">
                        <svg x="-2" y="-67" width="51" height="125">
                            ${unsafeSVG(CurrentAfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                       .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showBeforeLeg2Zone1}">
                        <svg x="-2" y="57" width="38" height="125">
                            ${unsafeSVG(BeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg2Zone1}">
                        <svg x="-2" y="57" width="38" height="125">
                            ${unsafeSVG(CurrentBeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                        .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showLeg2Zone1}">
                        <svg x="-145" y="57" width="144" height="125">
                            ${unsafeSVG(Leg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg2Zone1}">
                        <svg x="-145" y="57" width="144" height="125">
                            ${unsafeSVG(CurrentLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                  .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showAfterLeg2Zone1}">
                        <svg x="-182" y="57" width="38" height="125">
                            ${unsafeSVG(AfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showAfterLeg2Zone1}">
                        <svg x="-182" y="57" width="38" height="125">
                            ${unsafeSVG(CurrentAfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                       .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g>
                        <svg x="-20" y="38" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickOneZone1 === 0
                                ? Colors.instrumentTickmarkTertiary
                                : this.tickOneZone1 === 1
                                  ? Colors.alertRunningColor
                                  : this.tickOneZone1 === 2
                                    ? Colors.alertWarningColor
                                    : this.tickOneZone1 === 3
                                      ? Colors.alertAlarmColor
                                      : this.tickOneZone1 === 4
                                        ? Colors.instrumentEnhancedPrimary
                                        : Colors.instrumentEnhancedPrimary
                            }"
                            />
                        </svg>
                    </g>
                    <g>
                        <svg x="-20" y="165" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickTwoZone1 === 0
                                ? Colors.instrumentTickmarkTertiary
                                : this.tickTwoZone1 === 1
                                  ? Colors.alertRunningColor
                                  : this.tickTwoZone1 === 2
                                    ? Colors.alertWarningColor
                                    : this.tickTwoZone1 === 3
                                      ? Colors.alertAlarmColor
                                      : this.tickTwoZone1 === 4
                                        ? Colors.instrumentEnhancedPrimary
                                        : Colors.instrumentEnhancedPrimary
                            }"
                            />
                        </svg>
                    </g>

                    <!--Zone2/////////////////////////////////////////////////////////////////////////////////////////-->
                    <text class="ob-font-ui-label" x="100" y="0">
                      <tspan fill="${Colors.instrumentRegularSecondary}">${this.distanceForZoneTwo}</tspan>
                      <tspan fill="${Colors.instrumentTickMarkLabelSecondary}">${this.distanceUnit}</tspan>
                    </text>
                    <text class="ob-font-ui-label" x="100" y="15">
                      <tspan fill="${Colors.instrumentRegularSecondary}">${this.speedZone2}</tspan>
                      <tspan fill="${Colors.instrumentTickMarkLabelSecondary}">${this.speedUnit}</tspan>
                    </text>
                    <g style="visibility:${!this.showLeg1Zone2}">
                        <svg x="35" y="-67" width="144" height="125">
                            ${unsafeSVG(Leg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg1Zone2}">
                        <svg x="35" y="-67" width="144" height="125">
                            ${unsafeSVG(CurrentLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                  .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showAfterLeg1Zone2}">
                        <svg x="178" y="-67" width="38" height="125">
                            ${unsafeSVG(AfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showAfterLeg1Zone2}">
                        <svg x="178" y="-67" width="38" height="125">
                            ${unsafeSVG(CurrentAfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                       .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showBeforeLeg2Zone2}">
                        <svg x="178" y="57" width="38" height="125">
                            ${unsafeSVG(BeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg2Zone2}">
                        <svg x="178" y="57" width="38" height="125">
                            ${unsafeSVG(CurrentBeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                        .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showLeg2Zone2}">
                        <svg x="35" y="57" width="144" height="125">
                            ${unsafeSVG(Leg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg2Zone2}">
                        <svg x="35" y="57" width="144" height="125">
                            ${unsafeSVG(CurrentLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                  .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>

                    <g>
                        <svg x="160" y="38" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickOneZone2 === 0
                                ? Colors.instrumentTickmarkTertiary
                                : this.tickOneZone2 === 1
                                  ? Colors.alertRunningColor
                                  : this.tickOneZone2 === 2
                                    ? Colors.alertWarningColor
                                    : this.tickOneZone2 === 3
                                      ? Colors.alertAlarmColor
                                      : this.tickOneZone2 === 4
                                        ? Colors.instrumentEnhancedPrimary
                                        : Colors.instrumentEnhancedPrimary
                            }"
                            />
                        </svg>
                    </g>
                    <g>
                        <svg x="160" y="165" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickTwoZone2 === 0
                                ? Colors.instrumentTickmarkTertiary
                                : this.tickTwoZone2 === 1
                                  ? Colors.alertRunningColor
                                  : this.tickTwoZone2 === 2
                                    ? Colors.alertWarningColor
                                    : this.tickTwoZone2 === 3
                                      ? Colors.alertAlarmColor
                                      : this.tickTwoZone2 === 4
                                        ? Colors.instrumentEnhancedPrimary
                                        : Colors.instrumentEnhancedPrimary
                            }"
                            />
                        </svg>
                    </g>

                    <!--Zone3/////////////////////////////////////////////////////////////////////////////////////////-->
                    <text class="ob-font-ui-label" x="275" y="0">
                      <tspan fill="${Colors.instrumentRegularSecondary}">${this.distanceForZoneThree}</tspan>
                      <tspan fill="${Colors.instrumentTickMarkLabelSecondary}">${this.distanceUnit}</tspan>
                    </text>
                    <text class="ob-font-ui-label" x="275" y="15">
                      <tspan fill="${Colors.instrumentRegularSecondary}">${this.speedZone3}</tspan>
                      <tspan fill="${Colors.instrumentTickMarkLabelSecondary}">${this.speedUnit}</tspan>
                    </text>
                    <g style="visibility:${!this.showLeg1Zone3}">
                        <svg x="215" y="-67" width="144" height="125">
                            ${unsafeSVG(Leg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg1Zone3}">
                        <svg x="215" y="-67" width="144" height="125">
                            ${unsafeSVG(CurrentLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                  .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showAfterLeg1Zone3}">
                        <svg x="358" y="-67" width="38" height="125">
                            ${unsafeSVG(AfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showAfterLeg1Zone3}">
                        <svg x="358" y="-67" width="38" height="125">
                            ${unsafeSVG(CurrentAfterLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                       .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showBeforeLeg2Zone3}">
                        <svg x="358" y="57" width="38" height="125">
                            ${unsafeSVG(BeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showBeforeLeg2Zone3}">
                        <svg x="358" y="57" width="38" height="125">
                            ${unsafeSVG(CurrentBeforeLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                        .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${!this.showLeg2Zone3}">
                        <svg x="215" y="57" width="144" height="125">
                            ${unsafeSVG(Leg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`))}
                        </svg>
                    </g>
                    <g style="visibility:${this.showLeg2Zone3}">
                        <svg x="215" y="57" width="144" height="125">
                            ${unsafeSVG(CurrentLeg.replace('stroke="#999999"', `stroke="${Colors.containerBackdrop}"`)
                                                  .replace('fill="#B3D7FA"', `fill="${Colors.baseBlue050}"`))}
                        </svg>
                    </g>

                    <g>
                        <svg x="340" y="38" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickOneZone3 === 0
                                ? Colors.instrumentTickmarkTertiary
                                : this.tickOneZone3 === 1
                                  ? Colors.alertRunningColor
                                  : this.tickOneZone3 === 2
                                    ? Colors.alertWarningColor
                                    : this.tickOneZone3 === 3
                                      ? Colors.alertAlarmColor
                                      : this.tickOneZone3 === 4
                                        ? Colors.instrumentEnhancedPrimary
                                        : Colors.instrumentEnhancedPrimary
                            }"
                            />
                        </svg>
                    </g>
                    <g>
                        <svg x="340" y="165" width="20" height="20">
                            <circle cx="4" cy="4" r="4" fill="${
                              this.tickTwoZone3 === 0
                                ? Colors.instrumentTickmarkTertiary
                                : this.tickTwoZone3 === 1
                                  ? Colors.alertRunningColor
                                  : this.tickTwoZone3 === 2
                                    ? Colors.alertWarningColor
                                    : this.tickTwoZone3 === 3
                                      ? Colors.alertAlarmColor
                                      : this.tickTwoZone3 === 4
                                        ? Colors.instrumentEnhancedPrimary
                                        : Colors.instrumentEnhancedPrimary
                            }"
                            />
                        </svg>
                    </g>
                    
                </g>

                <g>
                    <svg x="-182" y="-21.5" width="575" height="261">
                        ${unsafeSVG(Orbit.replaceAll('stroke="var(--instrument-enhanced-primary-color)"', `stroke="${Colors.instrumentEnhancedPrimary}"`))}
                    </svg>
                </g>

                <g style="visibility:${this.hiddeBoatRight}" transform="scale(-1.85, 1.85)">
                    <svg x="${-this.distance * 0.78 + this.leg1Ship}" y="-27" width="36" height="48">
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

                <g style="visibility:${this.hiddeBoatLeft}" transform="scale(1.85, 1.85)">
                    <svg x="${this.completedCalibration ? this.acceptCalibration : -this.distance * 0.78 + this.leg2Ship}" y="59.5" width="36" height="48">  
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
                    <svg x="-182" y="-67" width="613" height="261">
                        ${unsafeSVG(Frame.replace('stroke="var(--instrument-enhanced-primary-color)"', `stroke="${Colors.instrumentEnhancedPrimary}"`))}
                    </svg>
                </g>
                
                </g>
                    <text x="110" y="205"  height="42" text-anchor="middle" style="font-weight: bold;"
                        fill="${Colors.instrumentRegularSecondary}"
                        class="ob-instrument-enhanced-primary-color-fill ob-font-ui-label">
                        ${'DISTANCES (NM): GPS '} ${this.gpsDistance}, STW ${this.stwDistance} (${this.errorRate}%)
                    </text>
                <g>

            </svg>`;
  }
}
