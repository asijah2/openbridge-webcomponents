import {svg, LitElement} from 'lit-element';
//import {ObElement} from '../obElement';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import {property} from 'lit/decorators.js';
import {customElement} from '../../decorator.js';
import { Colors } from '../interfaces.js';

import VerticalLine from './svgFiles/verticalLine.svg?raw';
import HorizontalLine from './svgFiles/horizontalLine.svg?raw';
import GpsLine from './svgFiles/gpsLine.svg?raw';
import MeasuredLine from './svgFiles/measuredLine.svg?raw';
import CalibratedLine from './svgFiles/calibratedLine.svg?raw';

/**
 * Temperature Graph component.
 *
 * @beta
 */
@customElement('ob-speed-status-graph')
export class SpeedStatusGraph extends LitElement {
  @property({type: String}) xLabel = 'x';
  @property({type: String}) yLabel = 'y';
  @property({type: Number}) maxSpeed = 25;
  @property({type: Number}) gpsSpeed = -1;
  @property({type: Number}) measuredSpeed = -1;
  @property({type: Number}) calibratedSpeed = -1;
  @property({type: Array}) listPoints = [
    [2.5, 2.5],
    [7.5, 12.5],
    [NaN, 12],
    [25, 25],
  ];
  @property({type: Number}) selectedPoint = 0;

  referencePoint = 0;
  zoneZero = 0;
  zoneOne = 0;
  zoneTwo = 0;
  zoneThree = 0;
  zoneFour = 0;
  zoneFive = 0;

  polyline = '';
  functionOneArray: [number, number][] = [];
  svgFunctionOne!: SVGSVGElement;

  protected override render(): unknown {
    this.validateSpeeds();
    this.setZoneSpeeds();
    this.createPolyline();
    this.createSvgFunction();

    return svg`
      <svg viewBox="-256 -236 534 490" class="ob-element-active-color-fill" style="width: 100%">
          <g>
            <svg x="-226" y="-206" width="1" height="425">
              ${unsafeSVG(VerticalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <!--TODO-->
          <g>
            <svg x="-226" y="219" width="425" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

            <text x="-256" y="-202" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneFive}</text>
            <text x="194" y="249" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneFive}</text>
            <text x="212" y="-160" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${'Zone 5'}</text>

          <g>
            <svg x="-226" y="134" width="425" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text x="-256" y="-116" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneFour}</text>
          <text x="108" y="249" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneFour}</text>
          <text x="212" y="-75" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${'Zone 4'}</text>

          <g>
            <svg x="-226" y="49" width="425" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text x="-256" y="-31" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneThree}</text>
          <text x="22" y="249" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneThree}</text>
          <text x="212" y="12" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${'Zone 3'}</text>

          <g>
            <svg x="-226" y="-36" width="425" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text x="-256" y="54" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneTwo}</text>
          <text x="-63" y="249" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneTwo}</text>
          <text x="212" y="95" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${'Zone 2'}</text>

          <g>
            <svg x="-226" y="-121" width="425" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text x="-256" y="139" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneOne}</text>
          <text x="-144" y="249" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneOne}</text>
          <text x="212" y="185" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${'Zone 1'}</text>

          <g>
            <svg x="-226" y="-206" width="425" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text x="-256" y="249" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneZero}</text>
          <!--
          <text x="-256" y="224" class="ob-font-ui-body">${this.zoneZero}</text>
          -->

          <!--Line-->
          <g visibility="${this.gpsSpeed === -1 ? 'hidden' : ''}">
            <svg x="-226" y=${219 - (this.gpsSpeed * 425) / this.maxSpeed} width="425" height="1">
              ${unsafeSVG(GpsLine.replace('stroke="#0080FF"', `stroke="${Colors.colorPrimitiveRunning}"`))}
            </svg>
          </g>
          <!--TODO maybe remove opacity-->
          <rect visibility="${this.gpsSpeed === -1 ? 'hidden' : ''}" x="202" y="${207 - (this.gpsSpeed * 425) / this.maxSpeed}" width="100" height="20" fill="${Colors.colorPrimitiveSurface}" class="ob-container-background-color-fill" opacity="0.9" />
          <text visibility="${this.gpsSpeed === -1 ? 'hidden' : ''}" x="202" y="${222 - (this.gpsSpeed * 425) / this.maxSpeed}" fill="${Colors.colorPrimitiveRunning}" class="ob-instrument-starboard-color-fill ob-font-ui-body">GPS ${this.gpsSpeed}kn</text>

          <!--Measured and calibrated lines-->
          <g visibility="${this.measuredSpeed === -1 ? 'hidden' : ''}" transform="rotate(${180})">
            <svg x=${225 - (this.measuredSpeed * 425) / this.maxSpeed} y="-220" width="1" height=${((this.calibratedSpeed > 0 ? this.calibratedSpeed : -this.calibratedSpeed) * 425) / this.maxSpeed + 1}>
              ${unsafeSVG(MeasuredLine.replace('stroke="var(--instrument-enhanced-primary-color)"', `stroke="${Colors.instrumentEnhancedPrimary}"`))}
            </svg>
          </g>

          <g visibility="${this.calibratedSpeed === -1 ? 'hidden' : ''}">
            <svg x="-226" y=${219 - (this.calibratedSpeed * 425) / this.maxSpeed} width=${((this.measuredSpeed > 0 ? this.measuredSpeed : -this.measuredSpeed) * 425) / this.maxSpeed} height="1">
              ${unsafeSVG(CalibratedLine.replace('stroke="var(--instrument-enhanced-primary-color)"', `stroke="${Colors.instrumentEnhancedPrimary}"`))}
            </svg>
          </g>

          <g>
            <svg x="-256" y="-276" width="512" height="512">
              <polyline 
                fill="none" stroke="${Colors.instrumentEnhancedPrimary}" stroke-width="1"
                points="${this.polyline}">
              </polyline>
            </svg>
          </g>

          <!--TODO added dataset-->
          <g>
            ${this.svgFunctionOne}
          </g>

          <text x="105" y="235" fill="${Colors.instrumentEnhancedPrimary}" class="ob-font-ui-body">${this.xLabel}</text>
          <text x="-226" y="-216" fill="${Colors.instrumentEnhancedPrimary}" class="ob-font-ui-body">${this.yLabel}</text>
      </svg>`;
  }

  validateSpeeds(): void {
    if (isNaN(this.maxSpeed) || this.maxSpeed < 5) {
      this.maxSpeed = 25;
    }
    if (isNaN(this.gpsSpeed)) {
      this.gpsSpeed = -1;
    }
    if (isNaN(this.measuredSpeed)) {
      this.measuredSpeed = -1;
    }
    if (isNaN(this.calibratedSpeed)) {
      this.calibratedSpeed = -1;
    }
  }

  createPolyline(): void {
    this.polyline = '';
    this.functionOneArray = [];

    let p1 = [30.5, 495.5];
    let p2 = [0, 0];
    let prev_p1 = [0, 0];

    // this is for polyline
    if (this.listPoints.length > 0) {
      this.polyline += '30.5, 495.5';
      for (let i = 0; i < this.listPoints.length; i++) {
        if (
          typeof this.listPoints[i][0] === 'number' &&
          typeof this.listPoints[i][1] === 'number' &&
          !isNaN(this.listPoints[i][0]) &&
          !isNaN(this.listPoints[i][1])
        ) {
          this.polyline +=
            ' ' +
            (30.5 + (Number(this.listPoints[i][0]) * 425) / this.maxSpeed) +
            ', ';
          this.polyline +=
            495 - (Number(this.listPoints[i][1]) * 425) / this.maxSpeed;
          this.functionOneArray.push([
            30.5 + (Number(this.listPoints[i][0]) * 425) / this.maxSpeed,
            495 - (Number(this.listPoints[i][1]) * 425) / this.maxSpeed,
          ]);

          p2 = [
            30.5 + (Number(this.listPoints[i][0]) * 425) / this.maxSpeed,
            495 - (Number(this.listPoints[i][1]) * 425) / this.maxSpeed,
          ];
          prev_p1 = p1;
          p1 = p2;
        }
      }

      /////////////////////////////////////////////////////////////////////////////
      //Draw the last line (from the last point to edge of the graph)
      p1 = prev_p1;
      if (p2[0] !== p1[0]) {
        const k = (p1[1] - p2[1]) / (p2[0] - p1[0]);
        //p1 = p2;
        let y_final = 70;
        let x_final = (p2[1] - y_final) / k + p2[0];
        if (x_final > 455.5) {
          x_final = 455.5;
          y_final = (p2[0] - x_final) * k + p2[1];
        }

        p2[0] = x_final;
        p2[1] = y_final;
      }
      /////////////////////////////////////////////////////////////////////////////

      this.polyline += ' ' + p2[0] + ', ';
      this.polyline += p2[1];
    }
  }

  createSvgFunction(): void {
    this.svgFunctionOne = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg'
    );
    this.svgFunctionOne.setAttribute('x', '-256'); //x="-256" y="-276" width="1000" height="512"
    this.svgFunctionOne.setAttribute('y', '-276');
    this.svgFunctionOne.setAttribute('width', '512');
    this.svgFunctionOne.setAttribute('height', '512');
    this.svgFunctionOne.setAttribute('class', 'ob-element-active-color-fill');

    for (let i = 0; i < this.functionOneArray.length; i++) {
      const circlex: number = this.functionOneArray[i][0];
      const circley: number = this.functionOneArray[i][1];

      const circle = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'circle'
      );
      circle.setAttribute('cx', circlex + '');
      circle.setAttribute('cy', circley + '');
      circle.setAttribute('r', 4 + '');
      //circle.setAttribute("stroke", "green");
      //circle.setAttribute("strokeWidth", 1 + '');
      circle.setAttribute('fill', 'var(--instrument-enhanced-primary-color)');

      //<circle cx=${30.5 + this.listPoints[0][0] * 425 / this.maxSpeed} cy=${495 - this.listPoints[0][1] * 425 / this.maxSpeed} r="7" stroke="var(--instrument-enhanced-primary-color)" stroke-width="1" fill="transparent" visibility="${selectedPointOne}"/>
      const circleStroke = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'circle'
      );
      circleStroke.setAttribute('cx', circlex + '');
      circleStroke.setAttribute('cy', circley + '');
      circleStroke.setAttribute('r', 7 + '');
      circleStroke.setAttribute(
        'stroke',
        'var(--instrument-enhanced-primary-color)'
      );
      circleStroke.setAttribute('strokeWidth', 1 + '');
      circleStroke.setAttribute('fill', 'transparent');
      circleStroke.setAttribute(
        'display',
        this.selectedPoint === i + 1 ? 'block' : 'none'
      );

      this.svgFunctionOne.appendChild(circle);
      this.svgFunctionOne.appendChild(circleStroke);
    }
  }

  setZoneSpeeds(): void {
    this.zoneZero = 0;
    this.zoneOne = Math.round((this.maxSpeed / 5) * 10) / 10;
    this.zoneTwo = Math.round((this.zoneOne + this.maxSpeed / 5) * 10) / 10;
    this.zoneThree = Math.round((this.zoneTwo + this.maxSpeed / 5) * 10) / 10;
    this.zoneFour = Math.round((this.zoneThree + this.maxSpeed / 5) * 10) / 10;
    this.zoneFive = Math.round((this.zoneFour + this.maxSpeed / 5) * 10) / 10;
  }
}
