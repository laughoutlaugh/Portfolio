import { Interactable } from './Interactable';
import { LayeredCanvasTexture } from '../LayeredCanvasTexture';
import { TextureElement } from "../../systems/Raycasting/TextureElement";
import { MeshLambertMaterial } from 'three';
import { applyPSXMaterial } from '/threejs-psx-shader-main/index.js'


class LeftScreen extends Interactable {
    constructor( modelData ) {
        super( modelData );

        this.layeredCanvasTexture = null;   // dynamic canvas texture
        this.textureElements = null;        // interactable in-texture elements
        this.setTextureElements();

        this.currentElem = null;            // element that cursor is currently over
        this.lastElem = null;               // previous element that cursor was over
        this.updateCanvas = false;

        this.CAMMARK = 'main';              // the camera position mark where this object is the focus

        this.mesh = this.scene.getObjectByName( 'leftScreen' );
        this.saveHex = this.mesh.material.emissive.getHex();

        if ( this.mesh ) this.add( this.mesh );


    } catch ( error ) {
        console.error( 'Class failed to receive left screen mesh', error );
    }

    convertToCanvasTexture( document ) {

        this.layeredCanvasTexture = new LayeredCanvasTexture( document, this.mesh.material );
        this.mesh.material.map = this.layeredCanvasTexture.texture;

    }

    onHoverUV( uv ) {

        const mousePos = { 'x': (uv.x * this.layeredCanvasTexture.width),
                        'y': (uv.y * this.layeredCanvasTexture.height) };

        this.lastElem = this.currentElem;
        this.findElement( mousePos ); // updates this.currentElem

        if ( this.lastElem !== this.currentElem ) {
            this.onHoverExit();
        }

        if ( this.updateCanvas ) {
            if ( this.currentElem ) {

                this.highlightElement( this.currentElem.bounds );
                this.updateCanvas = false;

            } else {

                this.onHoverExit();
                this.updateCanvas = false;

            }
        }
    }

    onHoverMesh() {

        this.mesh.material.emissive.setHex( 0x993300 );

    }

    onHoverExit() {

        this.layeredCanvasTexture.clearHighlight();
        this.mesh.material.emissive.setHex( this.saveHex );

    }

    onClickUV( cam ) {

        if ( this.currentElem ) { // if the cursor is over an interactable element
            this.highlightElement( this.currentElem.bounds );
            if (this.currentElem.id === 'code') {
                cam.setMark('code');
                console.log('CODE');
            } else if (this.currentElem.id === 'art') {
                cam.setMark('art');
                console.log('ART');
            }
        }
    }

    onClickMesh( cam ) {

        cam.setMark( this.CAMMARK );

    }

    findElement( mousePos ) {

        for ( const elem of this.textureElements ) {
            if ( elem.parent === 'desktop' ) {
                if ( this.containsPoint( mousePos, elem.bounds )) {
                    if ( elem === this.currentElem ) {
                        break; // if in current elem => end loop
                    } else if ( elem !== this.currentElem ) {
                        this.currentElem = elem;
                        this.updateCanvas = true;
                        break; // if in new elem => set to current elem and end loop
                    }
                } else if ( elem === this.textureElements[ this.textureElements.length - 1 ] ) {
                    this.currentElem = null;
                    this.updateCanvas = true; // if not in elems => set null
                }
            } else if ( elem.parent === 'dock' ) {
                console.log( 'DOCK' );
            } else {
                console.log( 'not desktop or dock');
            }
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

    setTextureElements() {

        this.textureElements = [
            new TextureElement( 'code', 'desktop', { x1: 58, y1: 20, x2: 243, y2: 250 }),
            new TextureElement( 'art', 'desktop', { x1: 270, y1: 20, x2: 458, y2: 250 } )
        ];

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