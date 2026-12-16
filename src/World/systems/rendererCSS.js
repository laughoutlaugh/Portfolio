import { CSS3DRenderer } from 'three/examples/jsm/renderers/CSS3DRenderer.js'

function createRendererCSS( elementCSS ) {
    const renderer = new CSS3DRenderer();

    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';

    return renderer;
}

export { createRendererCSS };