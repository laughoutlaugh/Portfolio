import { PerspectiveCamera } from 'three';

class CameraManager {
    constructor() {
        this.camera = new PerspectiveCamera(
            50, // fov
            window.innerWidth / window.innerHeight, // aspect ratio
            0.1, // near clipping plain ( 10 cm )
            15, // far clipping plain ( 100 m )
        );

        // positions of different sections of website
        this.MARKS = {
            main: { x: -0.8, y: 4.3, z: 0.1 },
            code: { x: 1.4, y: 4.5, z: 0 },
            art: { x: 0.4, y: 6.8, z: 0.8 }
        }

        this.mark = null; // current position

        this.setMark( 'main' );
        this.camera.rotation.x = -Math.PI / 20; // constant low tilt rotation

    }

    setMark( mark ) {
        if ( this.MARKS[mark] ) {
            this.camera.position.setX(this.MARKS[mark].x);
            this.camera.position.setY(this.MARKS[mark].y);
            this.camera.position.setZ(this.MARKS[mark].z);
            this.mark = mark;
        } else {
            console.log( 'Mark not found! Check CameraManger.marks for options' );
        }
    }
}

export { CameraManager };