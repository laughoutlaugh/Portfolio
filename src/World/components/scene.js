import { Color, Scene, Fog } from 'three';

function createScene() {
    const scene = new Scene();

    scene.background = new Color( '#43675b' );

    scene.fog = new Fog(
        '#43675b',  // color
        1,          // near
        100         // far
    );

    return scene;
}

export { createScene };