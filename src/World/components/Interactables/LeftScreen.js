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
        this.interactableElems = [ this.desktop, this.dock ];
        this.currentElem = null;

        this.mesh = this.scene.getObjectByName( 'leftScreen' );

        if ( this.mesh ) this.add( this.mesh );


    } catch ( error ) {
        console.error( 'Class failed to receive left screen mesh', error );
    }

    onHover( uv ) {

        const mousePos = { 'x': (uv.x * this.layeredCanvasTexture.width).toFixed( 2 ),
                        'y': (uv.y * this.layeredCanvasTexture.height).toFixed( 2 ) };


        //console.log ( mousePos );
        this.findElement( mousePos );


    }

    onHoverExit() {

        this.layeredCanvasTexture.clearHighlight();

    }

    onClick() {
        // Navigate to another section
    }

    findElement( mousePos ) {

        if ( this.containsPoint( mousePos, this.desktop.main ) ) {

            for ( const [key,value] of Object.entries(this.desktop) ) {

                if ( value.bounds ) { // if value is in any child bounds
                    if (this.containsPoint(mousePos, value.bounds) && key !== this.currentElem) {

                        this.currentElem = key;
                        this.highlightElement( value.bounds );
                        console.log(key);

                    }
                }
            }

        } else if ( this.currentElem !== this.dock ) {
            console.log( 'dock' );
            this.currentElem = this.dock;
        }

    }

    containsPoint( point, rect ) {
        return point.x >= rect.x1 &&
            point.x <= rect.x2 &&
            point.y >= rect.y1 &&
            point.y <= rect.y2;
    }

    highlightElement( elemBounds ) {

        this.layeredCanvasTexture.createHighlight( elemBounds );

    }

    convertToCanvasTexture( document ) {

        this.layeredCanvasTexture = new LayeredCanvasTexture( document, this.mesh.material );
        this.mesh.material.map = this.layeredCanvasTexture.texture;

    }

    setTextureInteractables() {

        this.desktop = {
            main: { x1: 0, y1: 0, x2: 512, y2: 270 },
            code: {
                bounds: { x1: 58, y1: 20, x2: 243, y2: 250 },
                highlight: 'rectangle'
            },
            art: {
                bounds: { x1: 270, y1: 20, x2: 458, y2: 250 },
                highlight: 'rectangle'
            }
        }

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