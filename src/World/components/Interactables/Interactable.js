import { Group } from 'three';

class Interactable extends Group {
    constructor( modelData ) {
        super();

        this.scene = modelData.scene;

        this.hovered = false;
        this.enabled = true;

    } catch ( error ) {
        console.log( 'Base class failed to load modelData', error );
    }

    onHover() {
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

