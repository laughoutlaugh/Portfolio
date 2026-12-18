import { Raycaster } from 'three';

class InteractionManager {
    constructor( scene, camera) {
        this.raycaster = new Raycaster();
        this.pickedObject = null;

        this.camera = camera;
        this.pickPos = { x: -10000, y: -10000 };

        this.interactableObjects = []
    }

    setPickPos( pos ) {
        this.pickPos = pos;
    }

    pick() {

        // restore the color if there is a picked object
        if ( this.pickedObject ) {
            this.pickedObject.material.emissive.setHex( this.pickedObjectSavedColor );
            this.pickedObject = undefined;
        }

        // cast a ray through the frustum
        this.raycaster.setFromCamera( this.pickPos, this.camera );

        // get the list of object the ray intersected
        const intersectedObjects = this.raycaster.intersectObjects( this.interactableObjects );

        if ( intersectedObjects.length ) {
            // pick first object, its closest
            this.pickedObject = intersectedObjects[ 0 ].object;

            // save its color
            this.pickedObjectSavedColor = this.pickedObject.material.emissive.getHex();

            // set its emissive color to orange
            this.pickedObject.material.emissive.setHex( 0x993300 );
        }
    }

    tick( delta ) {
        this.pick();
    }
}

export { InteractionManager };