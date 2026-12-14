import { CSS3DRenderer, CSS3DObject } from 'three/examples/jsm/renderers/CSS3DRenderer.js'

class CSSRenderer {
    constructor( document ) {
        this.renderer = new CSS3DRenderer();
        this.renderer.setSize( width, height );
        this.renderer.domElement.style.cssText = 'position:absolute;inset:0;pointer-events:none';
        document.querySelector( '#app' ).appendChild( this.renderer.domElement );
    }
}