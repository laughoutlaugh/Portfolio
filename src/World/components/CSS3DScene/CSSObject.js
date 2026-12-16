import { Group, Vector3 } from 'three';
import { CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';

class CSSObject extends Group {

    constructor( htmlElement ) {

        super();

        this.htmlElement = htmlElement;

        this.width = 60;
        this.height = 60;

        this.htmlElement.style.width = this.width + 'px';
        this.htmlElement.style.height = this.height + 'px';

        this.object = new CSS3DObject( htmlElement );


        this.htmlElement.style.visibility = 'visible';

        this.add( this.object );

        this.object.scale.setScalar( 0.008 )
        this.object.position.set( -0.8, 4, -1.8 );


    }

    setTarget( target ) {

        console.log( target );
        this.target = target;

        this.target.geometry.computeBoundingBox();
        const targetSize = new Vector3;
        this.target.geometry.boundingBox.getSize( targetSize );

        //this.object.width = targetSize.x;
        //this.object.height = targetSize.y;

        this.object.position.copy( target.position );
        this.object.quaternion.copy( target.quaternion );
        //this.object.scale.copy( target.scale );

        //this.htmlElement.width = targetSize.x;
        //this.htmlElement.height = targetSize.y;

    }
}

export { CSSObject };