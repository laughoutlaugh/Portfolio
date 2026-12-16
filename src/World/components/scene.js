import { Color, Scene, Fog } from 'three';

function createScene() {
    const scene = new Scene();

    scene.background = new Color( '#43675b' );

    return scene;
}

export { createScene };