import { Mesh, PlaneGeometry, MeshBasicMaterial, Group, Vector3,
        NoBlending, DoubleSide } from 'three';

class RenderHole extends Group {

    constructor( target ) {
        super();

        this.width = 1000;
        this.height = 1000;

        this.hole = new Mesh(
            new PlaneGeometry( this.width, this.height ),
            new MeshBasicMaterial({
                color: 0x000000,
                opacity: 0,
                transparent: false,
                blending: NoBlending,
                side: DoubleSide
            })
        );

        console.log( target );
        this.hole.position.copy( target.position );
        this.hole.quaternion.copy( target.quaternion );
        this.hole.scale.copy( target.scale );

        this.add( this.hole );

    }

    update( target ) {

        console.log( this.width + ' x ' + this.height );

        const targetWidth = target.element.style.width.slice( 0, -2 );
        const targetHeight = target.element.style.height.slice( 0, -2 );

        const widthScalar = targetWidth / this.width;
        const heightScalar = targetHeight / this.height;

        this.width *= widthScalar;
        this.height *= heightScalar;

        console.log( targetWidth + ' x ' + targetHeight );
        console.log( widthScalar + ' x ' + heightScalar );

        this.hole.position.copy( target.position );
        this.hole.quaternion.copy( target.quaternion );
        this.hole.scale.set( widthScalar, heightScalar, 1 );

        console.log( this.width + ' x ' + this.height );

    }
}

export { RenderHole };