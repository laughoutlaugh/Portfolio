import { Group, Vector3 } from 'three';
import { CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';
import { RenderHole } from './RenderHole';

class CSSObject extends Group {

    constructor( htmlElement ) {

        super(); // invoke superclass

        this.width = 100;
        this.height = 100;

        // assign HTML div and edit its size
        this.htmlElement = htmlElement;
        this.htmlElement.style.width = this.width + 'px';
        this.htmlElement.style.height = this.height + 'px';

        // intitialize CSS3D object and correct scale
        this.object = new CSS3DObject( htmlElement );
        this.object.scale.setScalar( 0.001 );

        this.htmlElement.style.visibility = 'visible';

        this.add( this.object );

        // create render hole mapped to CSS3D object
        //this.renderHole = new RenderHole( this.object );
        //this.add( this.renderHole );

    }

    setTarget( target ) {

        this.target = target;

        // move CSS3D object to the target objects position and local rotation
        this.object.position.copy( this.target.position );
        this.object.position.addScalar( -0.00001 );
        this.object.quaternion.copy( this.target.quaternion );

        // determine width and height of target object via bounding box and vector
        this.target.geometry.computeBoundingBox();
        const targetSize = new Vector3;
        this.target.geometry.boundingBox.getSize( targetSize );
        //console.log( targetSize.x + ' x ' + targetSize.y );

        // convert scene distance units to px
        this.width = targetSize.x * 1000;
        this.height = targetSize.y * 1000;
        // change size of div attached to CSS3D object
        this.htmlElement.style.width = this.width + 'px';
        this.htmlElement.style.height = this.height + 'px';


        //this.renderHole.update( this.object );
        //console.log( this.renderHole );

    }
}

export { CSSObject };