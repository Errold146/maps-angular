import { filter, map, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';

import { routes } from '../../../app.routes';

@Component({
    selector: 'navbar',
    imports: [AsyncPipe, RouterLink],
    templateUrl: './navbar.component.html',
})
export class NavbarComponent {

    router = inject(Router)

    routes = routes.map(route => ({
        path: route.path,
        title: `${ route.title ?? ''}`,
    }))

    pageTitle$ = this.router.events.pipe(
        filter(evt => evt instanceof NavigationEnd),
        map(evt => evt.url),
        map(url => routes.find(route => `/${route.path}` === url)?.title ?? '')
    )
}
