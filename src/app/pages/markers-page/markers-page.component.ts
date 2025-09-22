import { v4 as uuid } from "uuid";
import mapboxgl, { LngLatLike } from 'mapbox-gl';
import { DecimalPipe, JsonPipe } from '@angular/common';
import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';

import { environment } from '../../../environments/environment';
mapboxgl.accessToken = environment.mapboxKey

interface Marker {
    id: string
    mapboxMarker: mapboxgl.Marker
}

@Component({
    selector: 'markers-page',
    imports: [JsonPipe, DecimalPipe],
    templateUrl: './markers-page.component.html',
})
export class MarkersPageComponent implements AfterViewInit {

    divElement = viewChild<ElementRef>('map')
    map = signal<mapboxgl.Map | null>(null)
    markers = signal<Marker[]>([])

    async ngAfterViewInit() {
        if ( !this.divElement()?.nativeElement ) return;
        await new Promise(res => setTimeout(res, 80))

        const element = this.divElement()!.nativeElement

        const map = new mapboxgl.Map({
            container: element,
            style: 'mapbox://styles/mapbox/streets-v12', // style URL
            center: [-84.057647, 9.851693], // starting position [lng, lat]
            zoom: 16,
        })

        this.mapListeners(map)
    }

    mapListeners( map: mapboxgl.Map) {
        map.on('click', evt => this.mapClick(evt))
        this.map.set(map)
    }

    mapClick( evt: mapboxgl.MapMouseEvent ) {

        if ( !this.map() ) return;
        const map = this.map()!
        const color = '#xxxxxx'.replace(/x/g, (y) =>
            ((Math.random() * 16) | 0).toString(16)
        )

        const coords = evt.lngLat
        const mapboxMarker = new mapboxgl.Marker({
            color
        }).setLngLat(coords).addTo(map)

        const newMarker: Marker = {
            id: uuid(),
            mapboxMarker
        }

        this.markers.set([newMarker, ...this.markers()])
    }

    flyToMarker( lngLat: LngLatLike ) {
        if ( !this.map() ) return;

        this.map()?.flyTo({
            center: lngLat
        })
    }

    deleteMarker( marker: Marker ) {
        if ( !this.map() ) return;
        const map = this.map()!

        marker.mapboxMarker.remove()
        this.markers.set( this.markers().filter(m => m.id !== marker.id))
    }
}
