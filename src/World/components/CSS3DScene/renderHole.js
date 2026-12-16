import { Mesh, PlaneGeometry, MeshBasicMaterial, Vector3,
        NoBlending, DoubleSide } from 'three';

function createRenderHole( target ) {

    target.geometry.computeBoundingBox();
    const targetSize = new Vector3;
    target.geometry.boundingBox.getSize( targetSize );

    const hole = new Mesh(
        new PlaneGeometry( targetSize.x, targetSize.y ),
        new MeshBasicMaterial({ color: 0x000000, opacity: 0, transparent: false, blending: NoBlending, side: DoubleSide })
    );

    hole.position.copy( target.position );
    hole.quaternion.copy( target.quaternion );
    hole.scale.copy( target.scale );

    return hole;
}

export { createRenderHole };