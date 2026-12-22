import { Group } from 'three';


/**
 * Change GLB files to only include screen models. Monitor models are not used in interation; simplifies implementation.
 */

class Interactable extends Group {
    constructor( modelData ) {
        super();

        this.scene = modelData.scene;

        this.enabled = true;

    } catch ( error ) {
        console.log( 'Base class failed to load modelData', error );
    }

    onHoverUV() {
        // Implemented by subclasses
    }

    onHoverMesh() {
        // Implement by subclasses
    }

    onHoverExit() {
        // Implemented by subclasses
    }

    onClick() {
        // Implemented by subclasses
    }

    tick ( delta ) {
        // Implemented by subclasses
    }
}


export { Interactable };

