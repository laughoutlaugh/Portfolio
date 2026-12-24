import { CanvasTexture } from "three";

class LayeredCanvasTexture {

    constructor( document, material ) {

        this.imageTexture = material.map.source.data;

        // set canvas size to size of provided materials image texture
        this.width = material.map.source.data.width;
        this.height = material.map.source.data.height;

        console.log( this.width, this.height );

        this.backgroundCanvas = document.createElement( 'canvas' );
        this.hoverCanvas = document.createElement( 'canvas' );     // dynamic overlay canvas for highlighting
        this.uiCanvas = document.createElement( 'canvas' );
        this.finalCanvas = document.createElement( 'canvas' );  // canvas assigned to texture

        // set all the canvi to the same dimension
        this.finalCanvas.width = this.backgroundCanvas.width = this.uiCanvas.width
            = this.hoverCanvas.width = this.width;
        this.finalCanvas.height = this.backgroundCanvas.height = this.uiCanvas.height
            = this.hoverCanvas.height = this.height;


        // get canvas editing data
        this.backgroundCtx = this.backgroundCanvas.getContext( '2d' );
        this.uiCtx = this.uiCanvas.getContext( '2d' );
        this.hoverCtx = this.hoverCanvas.getContext( '2d' );
        this.finalCtx = this.finalCanvas.getContext( '2d' );

        this.finalCtx.filter = 'brightness(80%)';
        this.finalCtx.filter = 'saturate(120%)';

        this.backgroundCtx.drawImage( this.imageTexture, 0, 0 ); // draw original texture onto final canvas

        this.texture = new CanvasTexture( this.finalCanvas );
        this.texture.flipY = false; // correct texture mapping

        this.composite();

    }

    createHighlight( coords ) {

        // convert coords to width and height
        const width = coords.x2 - coords.x1;
        const height = coords.y2 - coords.y1;

        this.hoverCtx.fillStyle = "#777373";
        this.hoverCtx.globalAlpha = 0.3;
        this.hoverCtx.fillRect( coords.x1, coords.y1, width, height );
        this.hoverCtx.globalAlpha = 1; // correct for future canvas drawing

        this.composite();

    }

    clearHighlight() {
        this.hoverCtx.clearRect( 0, 0, this.width, this.height ); // draw original texture

        this.composite();
    }

    drawFiles() {
        this.uiCtx.fillStyle = "#373232";
        this.uiCtx.fillRect( 50, 15, 400, 250 );

        this.uiCtx.fillStyle = "#818181";
        this.uiCtx.fillRect( 50, 15, 80, 250 );

        this.uiCtx.fillStyle = "#504848";
        this.uiCtx.fillRect( 50, 15, 400, 20 );

        this.composite();
    }

    composite() {
        this.finalCtx.clearRect(0, 0, this.width, this.height);

        this.finalCtx.drawImage( this.backgroundCanvas, 0, 0 );
        this.finalCtx.drawImage( this.uiCanvas, 0, 0 );
        this.finalCtx.drawImage( this.hoverCanvas, 0, 0 );

        this.texture.needsUpdate = true;
    }
}

export { LayeredCanvasTexture };