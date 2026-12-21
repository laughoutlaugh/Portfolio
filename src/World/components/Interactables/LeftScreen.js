import { Interactable } from './Interactable';
import { LayeredCanvasTexture } from '../LayeredCanvasTexture';
import { MeshLambertMaterial } from 'three';
import { applyPSXMaterial } from '/threejs-psx-shader-main/index.js'


class LeftScreen extends Interactable {
    constructor( modelData ) {
        super( modelData );

        this.layeredCanvasTexture = null;
        this.desktop = null;
        this.dock = null;
        this.setTextureInteractables();
        this.currentElem = null;
        this.updateCanvas = false;

        this.mesh = this.scene.getObjectByName( 'leftScreen' );

        if ( this.mesh ) this.add( this.mesh );


    } catch ( error ) {
        console.error( 'Class failed to receive left screen mesh', error );
    }

    convertToCanvasTexture( document ) {

        this.layeredCanvasTexture = new LayeredCanvasTexture( document, this.mesh.material );
        this.mesh.material.map = this.layeredCanvasTexture.texture;

    }

    onHover( uv ) {

        const mousePos = { 'x': (uv.x * this.layeredCanvasTexture.width).toFixed( 2 ),
                        'y': (uv.y * this.layeredCanvasTexture.height).toFixed( 2 ) };

        this.findElement( mousePos ); // updates this.currentElem

        if ( this.updateCanvas ) {
            if ( this.currentElem ) {

                this.highlightElement( this.currentElem );
                this.updateCanvas = false;

            } else {

                this.elemHoverExit();
                this.updateCanvas = false;

            }
        }
    }

    elemHoverExit() {

        this.layeredCanvasTexture.clearHighlight();

    }

    onClick( cam ) {

        if ( this.currentElem === this.desktop.code ) {
            cam.position.set( 1.4, 4.5, 0 );
            console.log( 'CODE' );
        } else if ( this.currentElem === this.desktop.art ) {
            console.log( 'ART' );
        }

    }

    findElement( mousePos ) {

        if ( this.containsPoint( mousePos, this.desktop.main ) ) {
            for ( let [key,value] of Object.entries(this.desktop) ) {
                if ( key !== 'main' ) {
                    if ( this.containsPoint(mousePos, value) ) {
                        if ( value === this.currentElem ) {
                            break; // if in same elem => end loop
                        } else if ( value !== this.currentElem ) {
                            this.currentElem = value;
                            this.updateCanvas = true;
                            break; // if in new elem => set and end loop
                        }
                    } else if ( key === 'art' ) { // if not in last entry
                        this.currentElem = null;
                        this.updateCanvas = true; // if not in elems => set null

                    }
                }
            }
        } else if ( this.currentElem !== this.dock ) {
            this.currentElem = this.dock.main;
        }

    }

    highlightElement( elemBounds ) {

        if ( this.updateCanvas ) this.layeredCanvasTexture.createHighlight( elemBounds );

    }

    containsPoint( point, rect ) {
        return point.x >= rect.x1 &&
            point.x <= rect.x2 &&
            point.y >= rect.y1 &&
            point.y <= rect.y2;
    }

    setTextureInteractables() {

        this.desktop = {
            main: { x1: 0, y1: 0, x2: 512, y2: 270 },
            code: { x1: 58, y1: 20, x2: 243, y2: 250 },
            art: { x1: 270, y1: 20, x2: 458, y2: 250 }
        };

        // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        // Change image to have Blender, GIMP, Godot, Krita, Webstorm, Pycharm
        // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

        this.dock = {
            main: { x1: 0, y1: 271, x2: 512, y2: 288 },
            apps: {
                bounds: [],
                highlight: 'circle'
            },
            store: {
                bounds: [],
                highlight: 'circle'
            },
            settings: {
                bounds: [],
                highlight: 'circle'
            },
            terminal: {
                bounds: [],
                highlight: 'circle'
            },
            files: {
                bounds: [],
                highlight: 'circle'
            },
            joplin: {
                bounds: [],
                highlight: 'circle'
            },
            discord: {
                bounds: [],
                highlight: 'circle'
            },
            firefox: {
                bounds: [],
                highlight: 'circle'
            },
            disPing: {
                bounds: [],
                highlight: 'circle'
            },
            box: {
                bounds: [],
                highlight: 'circle'
            },
            eyedrop: {
                bounds: [],
                highlight: 'circle'
            },
            volume: {
                bounds: [],
                highlight: 'circle'
            },
            bluetooth: {
                bounds: [],
                highlight: 'circle'
            },
            notifs: {
                bounds: [],
                highlight: 'circle'
            },
            timeDate: {
                bounds: [],
                highlight: 'circle'
            },
            power: {
                bounds: [],
                highlight: 'circle'
            },
        }
    }
}

export { LeftScreen };