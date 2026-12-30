import { PerspectiveCamera, MathUtils, Object3D } from 'three';

/**
 * Start camera further, then zoom in
 */

class CameraManager {
    constructor() {
        this.camera = new PerspectiveCamera(
            50, // fov
            window.innerWidth / window.innerHeight, // aspect ratio
            0.1, // near clipping plain
            15, // far clipping plain
        );

        this.rig = new Object3D();
        this.rig.add( this.camera );

        // positions of different sections of website
        this.MARKS = {
            lights: { x: 0, y: 7, z: 4, rx: -28, ry: 0 },
            dev: { x: 0, y: 5.3, z: 3, rx: -15, ry: 0 },
            main: { x: -1, y: 4.4, z: 0.1, rx: -9, ry: 0 },
            code: { x: 1.4, y: 4.5, z: 0, rx: -9, ry: 0 },
            art: { x: 0.4, y: 6.8, z: 0.8, rx: -9, ry: 0 },
            about: { x: -4.2, y: 5.2, z: 0.8, rx: 0, ry: 87 },
        }

        this.mark = null; // current position
        this.swayStrength = 4;

        this.setMark( 'main' );

    }

    setMark( mark ) {
        if ( this.MARKS[mark] ) {
            this.rig.position.setX( this.MARKS[mark].x) ;
            this.rig.position.setY( this.MARKS[mark].y) ;
            this.rig.position.setZ( this.MARKS[mark].z) ;
            this.rig.rotation.y = ( MathUtils.degToRad(this.MARKS[mark].ry) );
            this.rig.rotation.x = ( MathUtils.degToRad(this.MARKS[mark].rx) );
            this.mark = mark;
        } else {
            console.log( 'Mark not found! Check CameraManger.marks for options' );
        }
    }

    adjustCamera( targetPick ) {

        this.camera.rotation.y = MathUtils.degToRad( - ( targetPick.x * this.swayStrength ) );
        this.camera.rotation.x = MathUtils.degToRad( ( targetPick.y * this.swayStrength ) );

    }
}

export { CameraManager };