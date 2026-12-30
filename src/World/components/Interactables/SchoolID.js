import { Interactable } from './Interactable';
import { createStripeShaderMat } from '/src/World/systems/Raycasting/highlightShader';
import { createOutline, removeOutline } from '/src/World/systems/Raycasting/outlineEffect';

/**
 * draw back button on whiteboard
 */
class SchoolID extends Interactable {
    constructor( modelData ) {
        super( modelData );

        this.mesh = this.scene.getObjectByName( 'schoolID' );
        this.useOutline = true;

        if ( this.mesh ) this.add( this.mesh );

    } catch ( error ) {
        console.error( 'Class failed to receive school ID mesh', error );
    }

    onHoverMesh() {
        this.mesh.material = createStripeShaderMat( this.mesh );
        return createOutline( this.mesh ); // pass outline mesh to InteractionManager
    }

    onHoverExit() {
        this.mesh.material = this.saveMaterial; // overwrite shader highlight material
        this.mesh.renderOrder = this.saveRenderOrder;
        return this.useOutline;
    }

    onClickMesh( cam ) {
        // Navigate to another section
        console.log( 'ID' );
        cam.setMark( 'about' );
    }


}

export { SchoolID };