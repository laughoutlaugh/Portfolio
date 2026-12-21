import { Raycaster } from 'three';
import {LeftScreen} from "../../components/Interactables/LeftScreen";

class InteractionManager {
    constructor( scene, camera) {
        this.raycaster = new Raycaster();
        this.pickedObject = null;

        this.camera = camera;
        this.pickPos = { x: -10000, y: -10000 };
        this.lastUVCoord = { x: 0, y: 0 };

        this.interactableObjects = []
    }

    setPickPos( pos ) {
        this.pickPos = pos;
    }

    pick() {

        // cast a ray through the frustum
        this.raycaster.setFromCamera( this.pickPos, this.camera );

        // get the list of object the ray intersected
        const intersectedObjects = this.raycaster.intersectObjects( this.interactableObjects );

        if ( intersectedObjects.length ) {
            // pick first object, its closest
            this.pickedObject = intersectedObjects[ 0 ].object;
            this.uv = intersectedObjects[ 0 ].uv;

            // only call object if mouse position changes
            if ( this.uv.x !== this.lastUVCoord.x || this.uv.y !== this.lastUVCoord.y ) {
                this.callObjectEnter();
                this.lastUVCoord = this.uv;
            }
        } else {
            this.callObjectExit()
            this.pickedObject = null;
        }
    }

    callObjectEnter() {

        if ( this.pickedObject.parent ) { // if object is in group
            this.pickedObject.parent.onHover( this.uv ); // call relevant group function

        } else if ( this.pickedObject ) {
            console.log( this.pickedObject );
        }
    }

    callObjectExit() {

        if ( this.pickedObject == null ) {
            return;
        }

        if ( this.pickedObject.parent ) { // if object is in group

            this.pickedObject.parent.onHoverExit(); // call relevant group function

        } else if ( this.pickedObject ) {

            console.log( this.pickedObject );

        }
    }

    handleClick() {

        if ( this.pickedObject.parent ) {
            this.pickedObject.parent.onClick( this.camera );

        } else if ( this.pickedObject ) {
            this.pickedObject.onClick( this.camera );
        }


    }

    tick( delta ) {
        this.pick();
    }
}

export { InteractionManager };