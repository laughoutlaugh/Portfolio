import { PerspectiveCamera } from 'three';

function createCamera() {
    const camera = new PerspectiveCamera(
        50, // fov
        window.innerWidth / window.innerHeight, // aspect ratio
        0.1, // near clipping plain ( 10 cm )
        15, // far clipping plain ( 100 m )
    );

    // move camera back
    camera.position.set( 0.3, 4, 0.2 );

    return camera;
}

export { createCamera };