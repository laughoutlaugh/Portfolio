import {Interactable} from './Interactable';
import {LayeredCanvasTexture} from "../LayeredCanvasTexture";
import {TextureElement} from "./TextureElement";

class Screen extends Interactable {
    constructor( modelData ) {
        super( modelData );

        this.layeredCanvasTexture = null;   // dynamic canvas texture
        this.textureElements = null;        // interactable in-texture elements

        this.currentElem = null;            // element that cursor is currently over
        this.lastElem = null;               // previous element that cursor was over
        this.updateCanvas = false;
        this.useOutlineEffect = false;
        this.useHighlightEffect = false;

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
        // implementation
    }

    onHoverExit() {

        this.layeredCanvasTexture.clearHighlight();
        this.mesh.material = this.saveMaterial;

    }

    onClickUV() {
        // implementation
    }

    onClickMesh( cam ) {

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

    findElement( mousePos ) {
        if ( !this.textureElements ) return null;

        try {
            parentGet: for ( const [parentID, parentValue] of Object.entries(this.textureElements) ) {
                if ( this.containsPoint( mousePos, parentValue.bounds ) ) {
                    for ( const elem of parentValue.children ) {
                        if ( this.containsPoint(mousePos, elem.bounds) ) {
                            if (elem === this.currentElem) {
                                break parentGet; // if in current elem => end loop
                            } else if (elem !== this.currentElem) {
                                this.currentElem = elem;
                                this.updateCanvas = true;
                                break parentGet; // if in new elem => set to current elem and end loop
                            }
                        }
                    }
                }

                this.currentElem = null;
                this.updateCanvas = true;
            }
        } catch ( error ) {
            console.log( 'Screen objects textureElements formatted incorrectly', error )
        }

    }

    setTextureElements() {
        // implementation
    }
}

export { Screen };