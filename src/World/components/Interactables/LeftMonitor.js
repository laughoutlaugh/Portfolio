import { Interactable } from './Interactable';

class LeftMonitor extends Interactable {
    constructor( model ) {
        super();

        this.screen = this.model.children.getObjectByName( 'screen' );
    }

    onHover() {
        // Monitor-specific hover behavior
    }

    onHoverExit() {
        // Restore normal appearance
    }

    onClick() {
        // Navigate to another section
    }
}

export { LeftMonitor };