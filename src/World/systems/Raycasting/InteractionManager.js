import { Raycaster } from 'three';
import {LeftScreen} from "../../components/Interactables/LeftScreen";

class InteractionManager {
    constructor( scene, camManager ) {
        this.raycaster = new Raycaster();
        this.pickedObject = null;

        this.camManager = camManager;
        this.camera = camManager.camera;

        this.pickPos = { x: -10000, y: -10000 };
        this.lastUVCoord = { x: 0, y: 0 };
        this.lastObject = null;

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

            if ( this.pickedObject !== this.lastObject ) { this.callObjectExit( this.lastObject ) }

            // only call object if mouse position changes
            if ( this.uv.x !== this.lastUVCoord.x || this.uv.y !== this.lastUVCoord.y ) {
                this.callObjectEnter();
                this.lastUVCoord = this.uv;
            }
        } else {
            this.pickedObject = null;
            this.callObjectExit( this.pickedObject )
        }
    }

    callObjectEnter() {

        if ( this.camManager.mark === 'main' ) {
            this.pickedObject.parent.onHoverUV( this.uv );

        } else if ( this.camManager.mark === 'code' ) {
            this.pickedObject.parent.onHoverMesh();
        }
    }

    callObjectExit( object ) {

        if ( object == null ) {
            for ( const obj of this.interactableObjects ) {
                obj.onHoverExit();
            }
        } else {
            object.parent.onHoverExit();
        }
    }

    handleClick() {

        if ( this.pickedObject.parent ) {
            this.pickedObject.parent.onClick( this.camManager );

        } else if ( this.pickedObject ) {
            this.pickedObject.onClick( this.camManager );
        }


    }

    tick( delta ) {
        if ( this.pickedObject !== null ) { this.lastObject = this.pickedObject }
        this.pick();
    }
}

export { InteractionManager };