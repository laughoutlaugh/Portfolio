import { PerspectiveCamera } from 'three';

function createCamera() {
    const camera = new PerspectiveCamera(
        50, // fov
        window.innerWidth / window.innerHeight, // aspect ratio
        0.1, // near clipping plain ( 10 cm )
        15, // far clipping plain ( 100 m )
    );

    // move camera back
    //camera.position.set( -0.8, 4.3, 0.1 );
    camera.position.set( -0.2, 4.3, 0.3 );
    camera.rotation.x = -Math.PI / 20;

    return camera;
}

export { createCamera };