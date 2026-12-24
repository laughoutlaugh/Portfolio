import { Screen } from './Screen';
import {TextureElement} from "./TextureElement";

class RightScreen extends Screen {
    constructor( modelData ) {
        super( modelData );

        this.setTextureElements();

        this.CAMMARK = 'code';              // the camera position mark where this object is the focus

        this.mesh = this.scene.getObjectByName( 'rightScreen' );
        this.saveHex = this.mesh.material.emissive.getHex();

        if ( this.mesh ) this.add( this.mesh );

    } catch ( error ) {
        console.error( 'Class failed to receive left screen mesh', error );
    }

    convertToCanvasTexture( document ) {
        super.convertToCanvasTexture( document );
        this.layeredCanvasTexture.drawFiles();
        this.updateCanvas = true;
    }

    onHoverMesh() {
        this.mesh.material.emissive.setHex( 0x993300 );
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