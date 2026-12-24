import { Interactable } from './Interactable';

/**
 * draw back button on whiteboard
 */
class SchoolID extends Interactable {
    constructor( modelData ) {
        super( modelData );

        this.mesh = this.scene.getObjectByName( 'schoolID' );

        if ( this.mesh ) this.add( this.mesh );

    } catch ( error ) {
        console.error( 'Class failed to receive school ID mesh', error );
    }

    onHoverMesh() {
        // ID-specific hover behavior
    }

    onHoverExit() {
        // Restore normal appearance
    }

    onClickMesh( cam ) {
        // Navigate to another section
        console.log( 'ID' );
        cam.setMark( 'about' );
    }


}

export { SchoolID };