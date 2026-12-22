import { PerspectiveCamera } from 'three';

class CameraManager {
    constructor() {
        this.camera = new PerspectiveCamera(
            50, // fov
            window.innerWidth / window.innerHeight, // aspect ratio
            0.1, // near clipping plain ( 10 cm )
            15, // far clipping plain ( 100 m )
        );

        this.marks = {
            main: { x: -0.8, y: 4.3, z: 0.1 },
            code: { x: 1.4, y: 4.5, z: 0 },
            art: { x: 0.4, y: 6.8, z: 0.8 }
        }

        this.mark = null;

        this.setMark( 'main' );
        this.camera.rotation.x = -Math.PI / 20;

    }

    setMark( mark ) {
        if ( this.marks[mark] ) {
            this.camera.position.setX(this.marks[mark].x);
            this.camera.position.setY(this.marks[mark].y);
            this.camera.position.setZ(this.marks[mark].z);
            this.mark = mark;
        } else {
            console.log( 'Mark not found! Check CameraManger.marks for options' );
        }
    }
}

export { CameraManager };