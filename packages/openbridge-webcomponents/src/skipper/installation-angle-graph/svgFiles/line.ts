import {svg} from 'lit-element';

export function horizontalLine(data: {
  width: number;
  height: number;
  strokeWidth: number;
  strokeColor: string;
}) {
  return svg`
        <line x1="0" y1="${data.height}" x2="${data.width}" y2="${data.height}" stroke="${data.strokeColor}" stroke-width=${data.strokeWidth} class="ob-border-outline-color-stroke"/>
    `;
}

export function gpsLine(data: {
  width: number;
  height: number;
  strokeWidth: number;
  strokeColor: string;
}) {
  return svg`
        <line x1="0" y1="${data.height}" x2="${data.width}" y2="${data.height}" stroke="${data.strokeColor}" stroke-width=${data.strokeWidth} class="ob-instrument-starboard-color-stroke"/>
    `;
}
