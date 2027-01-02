import { CanvasTexture } from "three";
import * as htmlToImage from "html-to-image";

class LayeredCanvasTexture {

    constructor( document, targetDOM=null ) {

        // set canvas size to size of target DOM element
        if ( targetDOM ) {
            this.width = targetDOM.clientWidth;
            this.height = targetDOM.clientHeight;
            console.log( this.width, this.height );
            this.targetDOM = targetDOM;
        } else {
            this.width = 100;
            this.height = 100;
        }

        // create the many canvi
        this.backgroundCanvas = document.createElement( 'canvas' );
        this.hoverCanvas = document.createElement( 'canvas' );     // dynamic overlay canvas for highlighting
        this.uiCanvas = document.createElement( 'canvas' );
        this.vignetteCanvas = document.createElement( 'canvas' );
        this.staticCanvas = document.createElement( 'canvas' );
        this.finalCanvas = document.createElement( 'canvas' );  // canvas assigned to texture

        this.finalCanvas.width = this.backgroundCanvas.width = this.uiCanvas.width
            = this.hoverCanvas.width = this.vignetteCanvas.width = this.staticCanvas.width = this.width;
        this.finalCanvas.height = this.backgroundCanvas.height = this.uiCanvas.height
            = this.hoverCanvas.height = this.vignetteCanvas.height = this.staticCanvas.height =  this.height;

        // get canvas editing data
        this.backgroundCtx = this.backgroundCanvas.getContext( '2d' );
        this.uiCtx = this.uiCanvas.getContext( '2d' );
        this.hoverCtx = this.hoverCanvas.getContext( '2d' );
        this.vignetteCtx = this.vignetteCanvas.getContext( '2d' );
        this.staticCtx = this.staticCanvas.getContext( '2d' );
        this.finalCtx = this.finalCanvas.getContext( '2d' );

        this.texture = new CanvasTexture( this.finalCanvas );
        this.texture.flipY = false; // correct texture mapping

        this.composite();

    }

    async setHTMLCanvas() {
        htmlToImage
            .toCanvas( this.targetDOM, {
                width: 512,
                height: 288,
                canvasWidth: 512,
                canvasHeight: 288,
                pixelRatio: 1
            })

            .then(( canvas ) => {
                console.log( this.targetDOM );
                console.log( canvas );
                this.uiCanvas = canvas;

                this.composite();

            })

            .catch(( error ) => {
                console.log( 'HTML conversion failed', error );
            });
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

    clearCanvas( cvsCtx ) {
        const canvasCtx = cvsCtx || this.hoverCtx;
        canvasCtx.clearRect( 0, 0, this.width, this.height ); // draw original texture

        this.composite();
    }

    composite() {
        this.finalCtx.clearRect(0, 0, this.width, this.height);

        this.finalCtx.drawImage( this.backgroundCanvas, 0, 0 );
        this.finalCtx.drawImage( this.uiCanvas, 0, 0 );
        this.finalCtx.drawImage( this.hoverCanvas, 0, 0 );
        this.finalCtx.drawImage( this.staticCanvas, 0, 0 );
        this.finalCtx.drawImage( this.vignetteCanvas, 0, 0 );

        this.texture.needsUpdate = true;
    }

    tick( delta ) {}
}

export { LayeredCanvasTexture };