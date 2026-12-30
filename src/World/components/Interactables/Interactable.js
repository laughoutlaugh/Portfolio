import { Group } from 'three';
import { createStripeShaderMat } from '/src/World/systems/Raycasting/highlightShader';
import { createOutline, removeOutline } from '/src/World/systems/Raycasting/outlineEffect';

/**
 * Change GLB files to only include screen models. Monitor models are not used in interation; simplifies implementation.
 */

class Interactable extends Group {
    constructor( modelData ) {
        super();

        this.scene = modelData.scene;
        this.saveMaterial = modelData.scene.children[0].material;
        this.saveRenderOrder = modelData.scene.children[0].renderOrder;


    } catch ( error ) {
        console.log( 'Base class failed to load modelData', error );
    }

    onHoverUV() {
        // Implemented by subclasses
    }

    onHoverMesh() {
        // Implemented by subclasses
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

