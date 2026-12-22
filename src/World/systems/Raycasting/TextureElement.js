
class TextureElement {
    constructor( id=null, parent=null, bounds={}) {
        this.id = id;
        this.parent = parent;
        this.bounds = bounds;
    }

    setSection( section ) {
        this.parent = parent;
    }

    setBounds( x1, y1, x2, y2) {
        this.bounds = {
            x1: x1,
            y1: y1,
            x2: x2,
            y2: y2
        }
    }

    setId( id ) {
        this.id = id;
    }
}

export { TextureElement };