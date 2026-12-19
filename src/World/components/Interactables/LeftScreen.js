import { Interactable } from './Interactable';
import { MeshLambertMaterial } from 'three';
import { applyPSXMaterial } from '/threejs-psx-shader-main/index.js'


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

    convertTexture() {

        const material = applyPSXMaterial(
            new MeshLambertMaterial( {map: this.mesh.material.map} ),
            { snap: true, affine: 0.75 }
        );

        this.mesh.material = material;

    }

}

export { LeftScreen };