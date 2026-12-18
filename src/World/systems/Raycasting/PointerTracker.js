
class PointerTracker {
    constructor( canvas ) {

        this.canvas = canvas;
        this.pickPos = { x: 0, y: 0 };
        this.clearPickPos();

    }

    getCanvasRelativePos( event ) {
        const rect = this.canvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) * this.canvas.width / rect.width,
            y: (event.clientY - rect.top) * this.canvas.height / rect.height,
        };
    }

    setPickPos( event ) {
        const pos = this.getCanvasRelativePos( event );

        this.pickPos.x = ( pos.x / this.canvas.width ) *  2 - 1;
        this.pickPos.y = ( pos.y / this.canvas.height ) * -2 + 1;  // note we flip Y
    }

    clearPickPos() {
        this.pickPos.x = -100000;
        this.pickPos.y = -100000;
    }

    getPickPos() {
        return this.pickPos;
    }

}

export { PointerTracker };