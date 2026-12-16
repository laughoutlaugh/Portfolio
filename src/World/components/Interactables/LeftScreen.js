import { Interactable } from './Interactable';

class LeftScreen extends Interactable {
    constructor( modelData ) {
        super( modelData );

        this.mesh = this.scene.getObjectByName( 'leftScreen' );

        if ( this.mesh ) this.add( this.mesh );


    } catch ( error ) {
        console.error( 'Class failed to receive left screen mesh', error );
    }

    onHover() {
        // Monitor-specific hover behavior
    }

    onHoverExit() {
        // Restore normal appearance
    }

    onClick() {
        // Navigate to another section
        console.log( 'Left Screen!' );
    }


}

export { LeftScreen };