import { Group } from 'three';

class Interactable extends Group {
    constructor( model ) {
        super();

        this.model = model;
        this.add( model );

        this.hovered = false;
        this.enabled = true;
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
}


export { Interactable };

