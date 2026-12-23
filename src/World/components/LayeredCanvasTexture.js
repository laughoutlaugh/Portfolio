import { CanvasTexture } from "three";

class LayeredCanvasTexture {

    constructor( document, material ) {

        this.imageTexture = material.map.source.data;

        // set canvas size to size of provided materials image texture
        this.width = material.map.source.data.width;
        this.height = material.map.source.data.height;

        this.finalCanvas = document.createElement( "canvas" );  // canvas assigned to texture
        this.uiCanvas = document.createElement( "canvas" );     // dynamic overlay canvas for highlighting

        this.finalCanvas.width = this.width;
        this.finalCanvas.height = this.height;
        this.uiCanvas.width = this.width;
        this.uiCanvas.height = this.height;

        // get canvas editing data
        this.finalCtx = this.finalCanvas.getContext( '2d' );
        this.uiCtx = this.uiCanvas.getContext( '2d' );

        this.finalCtx.drawImage( this.imageTexture, 0, 0 ); // draw original texture onto final canvas

        this.texture = new CanvasTexture( this.finalCanvas );
        this.texture.flipY = false; // correct texture mapping

    }

    createHighlight( coords ) {

        // convert coords to width and height
        const width = coords.x2 - coords.x1;
        const height = coords.y2 - coords.y1;

        this.finalCtx.fillStyle = "#777373";
        this.finalCtx.globalAlpha = 0.3;
        this.finalCtx.fillRect( coords.x1, coords.y1, width, height );
        this.finalCtx.globalAlpha = 1; // correct for future canvas drawing

        this.texture.needsUpdate = true;

    }

    clearHighlight() {

        this.finalCtx.drawImage( this.imageTexture, 0, 0 ); // draw original texture

        this.texture.needsUpdate = true;

    }
}

export { LayeredCanvasTexture };