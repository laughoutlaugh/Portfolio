import { Interactable } from './Interactable';

class RightMonitor extends Interactable {
    constructor( modelData ) {
        super( modelData );

        console.log( 'Child class recieved model', modelData );

        this.monitor = this.scene.getObjectByName( 'rightMonitor' );
        this.screen = this.monitor.children[ 1 ];

        if ( this.monitor ) this.add( this.monitor );
        if ( this.screen ) this.add( this.screen );

    } catch ( error ) {
        console.error( 'Class failed to receive left monitor', error );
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

export { RightMonitor };