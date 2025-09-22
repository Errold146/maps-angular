import mapboxgl from 'mapbox-gl';
import { AfterViewInit, Component, ElementRef, input, viewChild } from '@angular/core';

import { environment } from '../../../../environments/environment';
mapboxgl.accessToken = environment.mapboxKey

@Component({
    selector: 'mini-map',
    imports: [],
    templateUrl: './mini-map.component.html',
    styles: `
        div {
            width: 100%;
            height: 260px;
        }
    `
})
export class MiniMapComponent implements AfterViewInit {

    divElement = viewChild<ElementRef>('map')
    lngLat = input.required<{lng: number, lat: number}>()
    zoom = input<number>(14)

    async ngAfterViewInit() {
        if ( !this.divElement()?.nativeElement ) return;

        await new Promise(res => setTimeout(res, 80))
        const element = this.divElement()!.nativeElement

        const map = new mapboxgl.Map({
            container: element,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: this.lngLat(),
            zoom: this.zoom(),
            interactive: false,
            pitch: 35,
        })

        new mapboxgl.Marker().setLngLat(this.lngLat()).addTo(map)
    }

}
