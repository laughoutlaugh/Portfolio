import { AmbientLight, MeshLambertMaterial } from 'three';
import { applyPSXMaterial } from '/threejs-psx-shader-main/index.js'


function setupRoom( roomData ) {

    let shadowCastingMeshes = [];
    let shadowReceivingMeshes = [];
    let vertexSnappingMeshes = [];

    correctAlphas( roomData );
    //convertPSX( roomData );

    const light = new AmbientLight();
    light.position.set( 0, 5, 0 );

    roomData.scene.children.push( light );

    return roomData.scene;
}

function correctAlphas( room ) {
    const alphaModels = [
        room.scene.getObjectByName( 'desk' ),
        room.scene.getObjectByName( 'microphone' ),
        room.scene.getObjectByName( 'birdCage' ),
        room.scene.getObjectByName( 'topTrinkets' ),
        room.scene.getObjectByName( 'miniBin' )
    ]

    for ( const object of alphaModels ) {
        object.material.transparent = false;
        object.material.alphaTest = 0.5;
        object.material.depthWrite = true;
    }
}

function convertPSX( room ) {

    console.log( room.scene.children.length );

    for ( const mesh of room.scene.children ) {


        if ( mesh.children.length > 0 ) {
            for ( const childMesh of mesh.children ) {

                childMesh.material = applyPSXMaterial(
                    new MeshLambertMaterial( {map: childMesh.material.map} ),
                    { snap: true, affine: 0.75 }
                );

            }
        } else {

            console.log( mesh.material.transparent );

            mesh.material = applyPSXMaterial(
                new MeshLambertMaterial( {map: mesh.material.map} ),
                { snap: true, affine: 0.75 }
            );

        }
    }

    /*
    const material = applyPSXMaterial(
        new MeshLambertMaterial( {map: this.mesh.material.map} ),
        { snap: true, affine: 0.75 }
    );
    */

}

// eventual shadow initialization
/**
function enableShadows() {

    for ( const mesh of shadowCastingMeshes ) {
        mesh.castShadow = true;
    }

    for ( const mesh of shadowReceivingMeshes ) {
        mesh.receiveShadow = true;
    }
}
**/


export { setupRoom };