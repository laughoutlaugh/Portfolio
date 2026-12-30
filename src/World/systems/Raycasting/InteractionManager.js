import { Raycaster } from 'three';
import { removeOutline } from './outlineEffect';

class InteractionManager {
    constructor( scene, camManager ) {
        this.raycaster = new Raycaster();
        this.pickedObject = null;

        this.camManager = camManager;
        this.camera = camManager.camera;
        this.scene = scene;

        this.pickPos = { x: -10000, y: -10000 }; // not over any interactable objects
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
        const intersectedObjects = this.raycaster.intersectObjects( this.interactableObjects, true );

        if ( intersectedObjects.length ) {
            // pick first object, its closest
            this.pickedObject = intersectedObjects[ 0 ].object;
            this.uv = intersectedObjects[ 0 ].uv;

            // end hover if picked object has changed to new object between ticks
            // ( this stops multiple objects from being highlighted at once )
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

        // if camera is at the camera position mark where the picked object is the focus
        if ( this.camManager.mark === this.pickedObject.parent.CAMMARK ) {
            this.pickedObject.parent.onHoverUV( this.uv );

        // if camera is not at the camera position mark where the picked object is the focus
        } else if ( this.camManager.mark !== this.pickedObject.parent.CAMMARK && this.lastObject !== this.pickedObject ) {
            const outline = this.pickedObject.parent.onHoverMesh();
            if ( outline ) { // if object returns outline object, add to scene
                this.scene.add( outline );
            }
        }
    }

    callObjectExit( object ) {

        // if cursor is not over interactable object
        if ( object == null ) {
            for ( const obj of this.interactableObjects ) {
                const rmOutline = obj.onHoverExit(); // make sure no objects are highlighted
                if ( rmOutline ) removeOutline( this.scene );
            }
        } else { // cursor is over interactable object
            const rmOutline = object.parent.onHoverExit();
            if ( rmOutline ) removeOutline( this.scene );
        }
    }

    handleClick() {

        if ( this.pickedObject == null ) return;

        // if camera is at the camera position mark where the picked object is the focus
        if ( this.camManager.mark === this.pickedObject.parent.CAMMARK ) {
            this.pickedObject.parent.onClickUV( this.camManager );

        // if camera is not at the camera position mark where the picked object is the focus
        } else if ( this.camManager.mark !== this.pickedObject.parent.CAMMARK ) {
            this.pickedObject.parent.onClickMesh( this.camManager );
        }

    }

    tick( delta ) {
        // when non-null object is picked update this.lastObject
        //if ( this.pickedObject !== null ) { this.lastObject = this.pickedObject }
        this.pick();
        this.lastObject = this.pickedObject
    }
}

export { InteractionManager };