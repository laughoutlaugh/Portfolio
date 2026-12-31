import { Screen } from './Screen';
import {TextureElement} from "./TextureElement";
import { createStripeShaderMat } from '/src/World/systems/Raycasting/highlightShader';
import { createOutline, removeOutline } from '/src/World/systems/Raycasting/outlineEffect';
import {LayeredCanvasTexture} from "../LayeredCanvasTexture";

class RightScreen extends Screen {
    constructor( modelData ) {
        super( modelData );

        this.setTextureElements();

        this.CAMMARK = 'code';              // the camera position mark where this object is the focus

        this.mesh = this.scene.getObjectByName( 'rightScreen' );

        if ( this.mesh ) this.add( this.mesh );

    } catch ( error ) {
        console.error( 'Class failed to receive left screen mesh', error );
    }

    convertToCanvasTexture(document, targetDOM) {
        this.layeredCanvasTexture = new LayeredCanvasTexture( document, targetDOM );
        this.mesh.material.map = this.layeredCanvasTexture.texture;
        this.updateCanvas = true;
    }

    onHoverMesh() {
    }

    onClickUV( cam ) {

        if ( this.currentElem ) { // if the cursor is over an interactable element
            this.highlightElement( this.currentElem.bounds );
        }
    }

    setTextureElements() {

    }


}

export { RightScreen };