import { AmbientLight } from 'three';

function setupRoom( room ) {
    const light = new AmbientLight();
    light.position.set( 0, 5, 0 );

    room.scene.children.push( light );


    correctAlphas( room );

    return room.scene;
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



export { setupRoom };