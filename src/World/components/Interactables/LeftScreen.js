import { Screen } from './Screen';
import {LeftCanvasTexture} from "../LeftCanvasTexture";
import { TextureElement } from "./TextureElement";
import { createStripeShaderMat } from '/src/World/systems/Raycasting/highlightShader';

class LeftScreen extends Screen {
    constructor( modelData ) {
        super( modelData );

        this.setTextureElements();

        this.CAMMARK = 'main';              // the camera position mark where this object is the focus

        this.mesh = this.scene.getObjectByName( 'leftScreen' );

        if ( this.mesh ) this.add( this.mesh );


    } catch ( error ) {
        console.error( 'Class failed to receive left screen mesh', error );
    }

    tick( delta ) {
        this.layeredCanvasTexture.tick( delta );
    }

    onHoverMesh() {
        this.mesh.material = createStripeShaderMat( this.mesh );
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

    convertToCanvasTexture(document, targetDOM) {
        this.layeredCanvasTexture = new LeftCanvasTexture( document, targetDOM );
        this.mesh.material.map = this.layeredCanvasTexture.texture;
        this.updateCanvas = true;
    }

    setTextureElements() {

        this.textureElements = {
            desktop: {
                bounds: {x1: 0, y1: 0, x2: 512, y2: 270},
                children: [
                    new TextureElement('code', 'desktop', {x1: 58, y1: 20, x2: 243, y2: 250}),
                    new TextureElement('art', 'desktop', {x1: 270, y1: 20, x2: 458, y2: 250})
                ]
            },
            dock: {
                bounds: {x1: 0, y1: 271, x2: 512, y2: 288},
                children: []
            }
        };
    }

}

export { LeftScreen };