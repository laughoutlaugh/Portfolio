import { AmbientLight } from 'three';

function setupRoom( roomData ) {
    const light = new AmbientLight();
    light.position.set( 0, 5, 0 );

    roomData.scene.children.push( light );

    let shadowCastingMeshes = [];
    let shadowReceivingMeshes = [];

    correctAlphas( roomData );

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