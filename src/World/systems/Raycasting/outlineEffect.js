import { MeshBasicMaterial, Mesh } from 'three';


const outlineMaterial = new MeshBasicMaterial( {
    color: '#B84507',
    depthTest: false, // render material above other scene objects
});


function createOutline( object ) {

    const outlineMesh = new Mesh( object.geometry, outlineMaterial );

    // set position to slightly behind target object
    outlineMesh.position.copy( object.position );
    outlineMesh.position.x -= 0.00001;
    outlineMesh.position.y -= 0.00001;
    outlineMesh.position.z -= 0.00001;

    outlineMesh.rotation.copy( object.rotation );

    outlineMesh.scale.copy( object.scale );
    outlineMesh.scale.setScalar( 1.05 );

    outlineMesh.name = 'outline'; // for outline mesh removal
    outlineMesh.renderOrder = 9999; // render outline mesh above other scene objects

    object.material.depthTest = false; // temporarily render target object above other scene objects

    object.renderOrder = 9999; // position target object above outline mesh

    return outlineMesh;
}

function removeOutline( scene ) {

    // correct target object and remove outline mesh
    if ( scene.getObjectByName( 'outline' )) {
        scene.remove(scene.getObjectByName( 'outline' ));
    }
}


export { createOutline, removeOutline };