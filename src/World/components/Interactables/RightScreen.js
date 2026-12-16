import { Interactable } from './Interactable';

class RightScreen extends Interactable {
    constructor( modelData ) {
        super( modelData );

        this.screen = this.scene.getObjectByName( 'rightScreen' );

        if ( this.screen ) this.add( this.screen );

    } catch ( error ) {
        console.error( 'Class failed to receive left screen', error );
    }

    onHover() {
        // Monitor-specific hover behavior
    }

    onHoverExit() {
        // Restore normal appearance
    }

    onClick() {
        // Navigate to another section
        console.log( 'Right Screen!' );
    }


}

export { RightScreen };