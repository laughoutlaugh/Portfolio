import { LayeredCanvasTexture } from "./LayeredCanvasTexture";

class LeftCanvasTexture extends LayeredCanvasTexture {
    constructor( document, targetDOM=null ) {
        super( document, targetDOM );
        this.offset = 0;
        this.elapsed = 0;
        this.createChecker()
        this.createEffect();
    }

    createChecker() {
        this.backgroundCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.backgroundCtx.clearRect(0, 0, this.width, this.height);

        //this.backgroundCtx.rotate(Math.PI / 4);
        this.backgroundCtx.translate(-this.width / 2, -this.height * 1.5);

        const tileSize = 32;

        this.offset = (this.offset + 0.3) % 64;

        for (let y = 0; y < this.height * 2.5; y += tileSize ) {
            for (let x = 0; x < this.width * 2.5; x += tileSize ) {
                const alternate = (Math.floor(x / tileSize) + Math.floor(y / tileSize)) % 2;
                this.backgroundCtx.fillStyle = alternate ? '#0c326c' : '#112051';
                this.backgroundCtx.fillRect( x + this.offset, y, tileSize, tileSize );
            }
        }

        this.composite();
    }

    createEffect() {
        //this.createNoise();
        this.createVignette();
    }

    createVignette( str ) {
        const strength = str || 0.7
        const centerX = this.width / 2;
        const centerY = this.height / 2;
        const vignette = this.vignetteCtx.createRadialGradient( centerX, centerY, 170, centerX, centerY, 260);
        vignette.addColorStop( 0, 'rgba(0,0,0,0)' );
        vignette.addColorStop( 0.7, `rgba(0,0,0,${strength-0.25})` );
        vignette.addColorStop( 0.9, `rgba(0,0,0,${strength-0.1})` );
        vignette.addColorStop( 1, `rgba(0,0,0,${strength})` );
        this.vignetteCtx.fillStyle = vignette;
        const rect = this.vignetteCtx.fillRect( 0, 0, this.width, this.height * 2 );
    }

    createStatic( opty, pxSize ) {
        const opacity = opty || 0.15;
        const pixelSize = pxSize || 6;
        this.clearCanvas( this.staticCtx );
        for (let i = 0; i < 1200; i++) {
            const width = (2 * pixelSize) + Math.floor(Math.random() * 25);
            const height = pixelSize + Math.floor(Math.random() * 5);
            const x = Math.floor(Math.random() * (this.width - width + 1));
            const y = Math.floor(Math.random() * (this.height - height + 1));

            //this.staticCtx.fillStyle = `hsl(0 0% ${brightness}%)`;
            this.staticCtx.fillStyle = `rgba(0, 0, 0, ${opacity})`;
            this.staticCtx.fillRect(x, y, width, height);
        }
        this.composite();
    }

    tick( delta ) {
        this.elapsed += delta;


        if ( this.elapsed >= 1 / 60 ) {
            this.createChecker();
            this.createStatic( 0.05, 0.5 );
            this.elapsed %= 1 / 60;
        }
    }
}

export { LeftCanvasTexture };