import {svg, LitElement} from 'lit-element';
//import {ObElement} from '../obElement';
import {property} from 'lit/decorators.js';
import {customElement} from '../../decorator.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import VerticalLine from './svgFiles/verticalLine.svg?raw';
import HorizontalLine from './svgFiles/horizontalLine.svg?raw';
import { Colors } from '../interfaces';

/**
 * Temperature Graph component.
 *
 * @beta
 */
@customElement('ob-temperature-graph')
export class TemperatureGraph extends LitElement {
  @property({type: Number}) width = 634;

  @property({type: String}) xLabel = 'x';
  @property({type: String}) yLabel = 'y';
  @property({type: Number}) maxTemperature = 50;
  @property({type: Number}) maxTime = 100;
  @property({type: Number}) maxTimeLabel = 3;
  @property({type: Number}) numberOfZones = 5;
  // @property({type: Array}) listPoints = [0, 2.3, 26, 5, 10, 5, 12.5, 41, 20, 16.67, 20, 12.5, 13, 50, 20.45, 15, 25, 14.5, 0,
  //                                       2.3, 5.5, 5, 9, 5, 12.5, 10, 12.5, 15, 14, 20, 15, 25, 14.5,
  //                                       0, 2.3, 5.5, 5, 9, 5, 30, 30, 30, 10, 12.5, 15, 14, 40, 15, 25, 14.5,
  //                                       0, 2.3, 5.5, 5, 9, 5, 12.5, 40, 33.34, 40, 10, 12.5, 15, 14, 20, 15, 25, 14.5,
  //                                       0, 2.3, 5.5, 5, 9, 5, 12.5, 10, 12.5, 15, 14, 20, 15, 25, 14.5,
  //                                       0, 2.3, 5.5, 5, 9, 5, 12.5, 10, 12.5, 15, 14, 20, 15, 25, 20.5,
  //                                       0, 2.3, 5.5, 5, 9, 5, 12.5, 10, 12.5, 15, 50];
  @property({type: Array}) listPoints = [
    26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2,
    26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2,
    26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2, 26.2,
    26.2, 26.2, 26.2, 26.2,
  ];

  referencePoint = 0;
  zoneZero = 0;
  lastZone = 0;

  // pointsZero = "30.5, 495.5";

  protected override render(): unknown {
    if (isNaN(this.maxTemperature)) {
      this.maxTemperature = 25;
    }

    let min = this.listPoints.length !== 0 ? 100 : 0;
    let max = this.listPoints.length !== 0 ? 0 : 25;
    let polyline = '';

    // this is for polyline
    if (this.listPoints.length > 0) {
      for (let i = 0; i < this.listPoints.length; i++) {
        if (Number(this.listPoints[i]) > max) {
          max = Number(this.listPoints[i]);
        }
        if (Number(this.listPoints[i]) < min) {
          min = Number(this.listPoints[i]);
        }
      }
      if (min === max) {
        max += 2;
        min -= 2;
      }
      // max += 5;
      // min -= 5;
      if (min < 0) {
        min = 0;
      }
      this.maxTemperature = max;
      this.zoneZero = min;
      this.lastZone = max;

      // polyline += "30.5, 495.5";
      for (let i = 0; i < this.listPoints.length; i++) {
        if (
          typeof this.listPoints[i] === 'number' &&
          !isNaN(this.listPoints[i])
        ) {
          polyline +=
            ' ' + (30.5 + (i * (this.width - 51.5)) / this.maxTime) + ', ';
          polyline +=
            495 -
            ((Number(this.listPoints[i]) - min) * 425) /
              (this.maxTemperature - min);
        }
      }
    }

    if (this.maxTemperature === 0) {
      this.maxTemperature = 1;
    }

    const svgFunctionOne = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg'
    );
    svgFunctionOne.setAttribute('x', '-260'); //x="-256" y="-276" width="1000" height="512"
    svgFunctionOne.setAttribute('y', '-276');
    svgFunctionOne.setAttribute('width', this.width - 20 + '');
    svgFunctionOne.setAttribute('height', '532');
    svgFunctionOne.setAttribute('class', 'ob-element-active-color-fill');


    // y labels and line
    let startZoneLabel = min;
    let zoneLabel = 0;
    let startZone = 0;
    let globalPosition = 0;
    for (let i = 0; i < this.numberOfZones - 1; i++) {
      zoneLabel =
        Math.round(
          (startZoneLabel + (this.maxTemperature - min) / this.numberOfZones) *
            100
        ) / 100;
      startZoneLabel = zoneLabel;
      globalPosition = startZone + 425 / this.numberOfZones;
      startZone = globalPosition;
      const line = createLine(
        34.5,
        this.width - 20,
        495.5 - globalPosition,
        495.5 - globalPosition,
        ''
      );

      line.setAttribute('stroke', Colors.instrumentFrameTertiary);
      line.setAttribute('stroke-width', '1');

      svgFunctionOne.appendChild(line);

      const label = createLabel(
        0,
        499.5 - globalPosition,
        zoneLabel.toFixed(1) + '',
        'ob-font-ui-body'
      );

      svgFunctionOne.appendChild(label);
    }

    this.lastZone = Number(
      (
        Math.round(
          (this.numberOfZones === 1
            ? this.maxTemperature
            : zoneLabel + (this.maxTemperature - min) / this.numberOfZones) *
            100
        ) / 100
      ).toFixed(0)
    );

    // x labels
    let startZoneX = 30.5;
    let globalPositionX: number;
    for (let i = 0; i < this.maxTimeLabel - 1; i++) {
      globalPositionX = startZoneX + (this.width - 49.5) / this.maxTimeLabel;
      startZoneX = globalPositionX;
      const line = createLine(
        globalPosition,
        globalPosition,
        495.5,
        495.5,
        'ob-border-outline-color-stroke'
      );
      svgFunctionOne.appendChild(line);

      const label = createLabel(
        globalPositionX - 2.5,
        520.5,
        i + 1 + '',
        'ob-element-active-color ob-font-ui-body'
      );
      svgFunctionOne.appendChild(label);
    }

    return svg`
      <svg viewBox="-260 -236 ${this.width} 500" class="ob-element-active-color-fill" style="width: 100%">
          <g>
            <svg x="-226" y="-206" width="1" height="425">
              ${unsafeSVG(VerticalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>
          
          <g>
            <svg x="578.5" y="210" width="1" height="10">
              ${unsafeSVG(VerticalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          ${svgFunctionOne}

          <!--TODO-->
          <g>
            <svg x="-226" y="219" width="${this.width - 49.5}" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text x="-260" y="-202" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.lastZone.toFixed(1)}</text>
          <text x="${this.width - 279}" fill="${Colors.instrumentTickMarkLabelSecondary}" y="244" class="ob-font-ui-body">${this.maxTimeLabel}</text>

          <g>
            <svg x="-226" y="-206" width="${this.width - 49.5}" height="1">
              ${unsafeSVG(HorizontalLine.replace('stroke="#999999"', `stroke="${Colors.instrumentFrameTertiary}"`))}
            </svg>
          </g>

          <text x="-260" y="225" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${this.zoneZero.toFixed(1)}</text>
          <text x="-228" y="244.5" fill="${Colors.instrumentTickMarkLabelSecondary}" class="ob-font-ui-body">${0}</text>
          
          <g>
            <svg x="-256" y="-276" width="${this.width - 20}" height="512">
              <polyline 
                fill="none" stroke=${Colors.colorCategoricalQualitative01} stroke-width="1"
                points="${polyline}">
              </polyline>
            </svg>
          </g>

          <text x="${this.width - 320}" y="260" fill=${Colors.instrumentTickMarkLabelSecondary} class="ob-font-ui-body">${this.xLabel}</text>
          <text x="-226" y="-216" fill=${Colors.instrumentTickMarkLabelSecondary} class="ob-font-ui-body">${this.yLabel}</text>
      </svg>`;
  }
}

function createLine(
  x1: number,
  x2: number,
  y1: number,
  y2: number,
  className: string
) {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', x1 + '');
  line.setAttribute('y1', y1 + '');
  line.setAttribute('x2', x2 + '');
  line.setAttribute('y2', y2 + '');
  line.setAttribute('class', className);
  // line.setAttribute("stroke-dasharray", "5.5")

  return line;
}

function createLabel(
  x: number,
  y: number,
  innerHtml: string,
  className: string
) {
  const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  label.setAttribute('x', x + '');
  label.setAttribute('y', y + '');
  label.setAttribute('class', className);
  label.innerHTML = innerHtml;
  label.setAttribute('fill', Colors.instrumentTickMarkLabelSecondary)

  return label;
}
