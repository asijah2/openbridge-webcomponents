import { customElement } from '../../decorator.js';
import { property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
// import { svg } from 'lit-element'
import { svg, LitElement } from 'lit';
//import { ObElement } from '../obElement.js';
import { Colors } from '../interfaces.js';
import VerticalLine from './svgFiles/verticalLine.svg?raw';
import HorizontalLine from './svgFiles/horizontalLine.svg?raw';
import GpsLine from './svgFiles/gpsLine.svg?raw';

/**
 * Installation Angle Graph component.
 *
 * @beta
 */
@customElement('ob-installation-angle-graph')
export class InstallationAngleGraph extends LitElement {
  @property({type: Number}) limit = 8;
  @property({type: Number}) maxSpeed = 0;
  @property({type: Number}) offset = -2.5;
  @property({type: Number}) listPoints = [
    [-4, 2.0, 2],
    [-2, 2.8, 2],
    [-3, 5.5, 2],
    [-2, 7.5, 1],
    [-3, 10.5, 0],
    [0, NaN, NaN],
  ];
  @property({type: Number}) selectedZone = 0;
  @property({type: Number}) gpsSpeed = -1;

  referencePoint = 0;
  zoneOne = 0;
  zoneTwo = 0;
  zoneThree = 0;
  zoneFour = 0;
  zoneFive = 0;

  selectedZonePositionY = -128; // zone 5

  showAvgOffset = true;
  showGps = false;

  protected override render(): unknown {
    
    if (isNaN(this.maxSpeed)) {
      this.maxSpeed = 25;
    }
    if (isNaN(this.limit)) {
      this.limit = 10;
    }
    if (isNaN(this.offset)) {
      this.offset = 0;
    }
    if (
      isNaN(this.gpsSpeed) ||
      this.gpsSpeed < 0 ||
      this.gpsSpeed > this.maxSpeed
    ) {
      this.showGps = false;
      this.gpsSpeed = -1;
    } else {
      this.showGps = true;
    }

    if (
      (this.offset > 0 && this.offset > this.limit) ||
      (this.offset < 0 && -this.offset > this.limit)
    ) {
      this.showAvgOffset = false;
    } else {
      this.showAvgOffset = true;
    }

    // this is for points
    const functionOneArray = [];
    for (let i = 0; i < this.listPoints.length; i++) {
      if (!isNaN(this.listPoints[i][0]) && !isNaN(this.listPoints[i][1])) {
        functionOneArray.push([
          220.5 + (this.listPoints[i][0] * 400) / (2 * this.limit),
          383 - (this.listPoints[i][1] * 255) / this.maxSpeed,
        ]);
      }
    }

    const svgFunctionOne = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg'
    );
    svgFunctionOne.setAttribute('x', '-256');
    svgFunctionOne.setAttribute('y', '-256');
    svgFunctionOne.setAttribute('width', '512');
    svgFunctionOne.setAttribute('height', '512');
    svgFunctionOne.setAttribute('class', 'ob-instrument-dynamic-color-fill');

    for (let i = 0; i < functionOneArray.length; i++) {
      const x: number = functionOneArray[i][0];
      const y: number = functionOneArray[i][1];

      if (this.listPoints[i][2] === 0) {
        // defaults
        const line = createLine(
          x,
          y,
          'var(--instrument-enhanced-primary-color)',
          5
        );
        svgFunctionOne.appendChild(line);
      } else if (this.listPoints[i][2] === 1) {
        // manual
        const circle = createCircle(
          x,
          y,
          4,
          `${Colors.instrumentEnhancedPrimary}`,
          '',
          0,
          0.5
        );
        svgFunctionOne.appendChild(circle);
      } else if (this.listPoints[i][2] === 2) {
        //seatest
        const circle = createCircle(
          x,
          y,
          4,
          `${Colors.instrumentEnhancedPrimary}`,
          '',
          0,
          1
        );
        svgFunctionOne.appendChild(circle);
      }

      const circleStroke = createCircle(
        x,
        y,
        7,
        'transparent',
        `${Colors.instrumentEnhancedPrimary}`,
        1,
        1
      );
      circleStroke.setAttribute(
        'display',
        this.selectedZone === i + 1 ? 'block' : 'none'
      );
      svgFunctionOne.appendChild(circleStroke);
    }

    if (this.maxSpeed !== 0) {
      this.zoneOne = Math.round((this.maxSpeed / 5) * 10) / 10;
      this.zoneTwo = Math.round((this.zoneOne + this.maxSpeed / 5) * 10) / 10;
      this.zoneThree = Math.round((this.zoneTwo + this.maxSpeed / 5) * 10) / 10;
      this.zoneFour =
        Math.round((this.zoneThree + this.maxSpeed / 5) * 10) / 10;
      this.zoneFive = Math.round((this.zoneFour + this.maxSpeed / 5) * 10) / 10;
    }

    return svg`
      <svg viewBox="-256 -156 496 316" class="ob-element-active-color-fill" style="width: 100%;">
          <g>
            <svg x="-36" y="-128" width="1" height="255">
              ${unsafeSVG(VerticalLine.replace('stroke="var(--border-outline-color)"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text fill="${Colors.elementNeutralColor}" class="ob-font-ui-label" x="-39" y="144">${0}°</text>

          <svg x="-236" y="-128" width="400" height="20" viewBox="0 0 400 20">
              ${unsafeSVG(HorizontalLine.replace('stroke="var(--border-outline-color)"', `stroke="${Colors.instrumentFrameTertiary}"`))}
          </svg>

          <text fill="${Colors.instrumentTickMarkLabelPrimary}" class="ob-font-ui-label" x="176" y="-125">${this.zoneFive}kn</text>
          <text fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-label" x="172" y="-100">${'Zone 5'}</text>

          <g>
            <svg x="-236" y="-77" width="400" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="var(--border-outline-color)"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text fill="${Colors.instrumentTickMarkLabelPrimary}" class="ob-font-ui-label" x="176" y="-74">${this.zoneFour}kn</text>
          <text fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-label" x="172" y="-49">${'Zone 4'}</text>

          <g>
            <svg x="-236" y="-26" width="400" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="var(--border-outline-color)"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text fill="${Colors.instrumentTickMarkLabelPrimary}" class="ob-font-ui-label" x="176" y="-23">${this.zoneThree}kn</text>
          <text fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-label" x="172" y="2">${'Zone 3'}</text>

          <g>
            <svg x="-236" y="25" width="400" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="var(--border-outline-color)"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text fill="${Colors.instrumentTickMarkLabelPrimary}" class="ob-font-ui-label" x="176" y="28">${this.zoneTwo}kn</text>
          <text fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-label" x="172" y="53">${'Zone 2'}</text>

          <g>
            <svg x="-236" y="76" width="400" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="var(--border-outline-color)"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text fill="${Colors.instrumentTickMarkLabelPrimary}" class="ob-font-ui-label" x="176" y="79">${this.zoneOne}kn</text>
          <text fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-label" x="172" y="104">${'Zone 1'}</text>

          <g>
            <svg x="-236" y="127" width="400" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="var(--border-outline-color)"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <!--Line-->
          <g visibility="${!this.showAvgOffset ? 'hidden' : ''}">
            <svg x="-256" y="-140" width="512" height="512" style="overflow: visible">
              <text fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-label" x=${210 + (this.offset * 400) / (2 * this.limit)} y="8" class="ob-instrument-dynamic-color-fill">AVG</text>
              <line x1=${220 + (this.offset * 400) / (2 * this.limit)} y1="12" x2=${220 + (this.offset * 400) / (2 * this.limit)} y2="267" fill="none" stroke="${Colors.instrumentEnhancedPrimary}" class="ob-instrument-instrument-enhanced-primary-color-stroke" stroke-width="1" stroke-dasharray="5,5"/>
            </svg>
          </g>

          ${svgFunctionOne}
          
          <text fill="${Colors.instrumentTickMarkLabelPrimary}" class="ob-font-ui-label" x="176" y="130">${this.referencePoint}kn</text>

          <text fill="${Colors.elementNeutralColor}" class="ob-font-ui-label" x="-236" y="144">${-this.limit}°</text>
          <text fill="${Colors.elementNeutralColor}" class="ob-font-ui-label" x="156" y="144">${this.limit}°</text>

          <!--Line-->
          <g visibility="${!this.showGps ? 'hidden' : ''}">
            <svg x="-236" y=${127 - (this.gpsSpeed * 255) / this.maxSpeed} width="400" height="2">
            ${unsafeSVG(GpsLine.replace('stroke="#0080FF"', `stroke="${Colors.baseIndigo500}"`))}
            </svg>
          </g>
          <!--TODO maybe remove opacity-->
          <rect visibility="${!this.showGps ? 'hidden' : ''}" x="162" y="${117 - (this.gpsSpeed * 255) / this.maxSpeed}" fill="${Colors.colorPrimitiveSurface}" width="100" height="20" class="ob-container-background-color-fill" opacity="0.9" />
          <text visibility="${!this.showGps ? 'hidden' : ''}" x="162" y="${132 - (this.gpsSpeed * 255) / this.maxSpeed}" fill="${Colors.baseIndigo500}" class="ob-instrument-starboard-color-fill ob-font-ui-body">GPS ${this.gpsSpeed}kn</text>

      </svg>`;
  }
}

// functions
function createCircle(
  circlex: number,
  circley: number,
  r: number,
  fill: string,
  stroke: string,
  strokeWidth: number,
  opacity: number
) {
  const circle = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'circle'
  );
  circle.setAttribute('cx', circlex + '');
  circle.setAttribute('cy', circley + '');
  circle.setAttribute('r', r + '');
  circle.setAttribute('fill', fill);
  circle.setAttribute('stroke', stroke + '');
  circle.setAttribute('strokeWidth', strokeWidth + '');
  circle.setAttribute('fill', fill);
  circle.setAttribute('opacity', opacity + '');

  return circle;
}

function createLine(x: number, y: number, stroke: string, strokeWidth: number) {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', x - 4 + '');
  line.setAttribute('y1', y + '');
  line.setAttribute('x2', x + 4 + '');
  line.setAttribute('y2', y + '');
  line.setAttribute('stroke', stroke);
  line.setAttribute('stroke-width', strokeWidth + 'px');

  return line;
}

