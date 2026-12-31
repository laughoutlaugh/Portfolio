import { LayeredCanvasTexture } from "./LayeredCanvasTexture";

class LeftCanvasTexture extends LayeredCanvasTexture {
    constructor( document, targetDOM=null ) {
        super( document, targetDOM );
        this.offset = 0;
        this.elapsed = 0;
        this.createChecker()
    }

    createChecker() {
        this.backgroundCtx.setTransform(1, 0, 0, 1, 0, 0);
        this.backgroundCtx.clearRect(0, 0, this.width, this.height);

        this.backgroundCtx.rotate(Math.PI / 4);
        this.backgroundCtx.translate(-this.width / 2, -this.height * 1.5);

        const tileSize = 32;

        this.offset = (this.offset + 0.3) % 64;

        for (let y = 0; y < this.height * 2.5; y += tileSize ) {
            for (let x = 0; x < this.width * 2.5; x += tileSize ) {
                const alternate = (Math.floor(x / tileSize) + Math.floor(y / tileSize)) % 2;
                this.backgroundCtx.fillStyle = alternate ? '#1148AB' : '#112051';
                this.backgroundCtx.fillRect( x + this.offset, y, tileSize, tileSize );
            }
        }

        this.composite();
    }

    tick( delta ) {
        this.elapsed += delta;

        if ( this.elapsed >= 1 / 60 ) {
            this.createChecker();
            this.elapsed %= 1 / 60;
        }
    }
}

export { LeftCanvasTexture };