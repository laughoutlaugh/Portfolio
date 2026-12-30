import { AmbientLight, PointLight, DirectionalLight, HemisphereLight, SpotLight } from 'three';
import { PointLightHelper, DirectionalLightHelper, SpotLightHelper } from 'three';
import { MeshLambertMaterial } from 'three';
import { applyPSXMaterial } from '/threejs-psx-shader-main/index.js'


function setupRoom( roomData ) {

    const shadowCastingMeshes = [
        roomData.scene.getObjectByName( 'leftMonitor' ),
        roomData.scene.getObjectByName( 'rightMonitor' ),
        roomData.scene.getObjectByName( 'ballRed' ),
        roomData.scene.getObjectByName( 'birdCage' ),
        roomData.scene.getObjectByName( 'cassetteStorage' ),
        roomData.scene.getObjectByName( 'desk' ),
        roomData.scene.getObjectByName( 'headphones' ),
        roomData.scene.getObjectByName( 'microphone' ),
        roomData.scene.getObjectByName( 'miniBin' ),
        roomData.scene.getObjectByName( 'miniCrate' ),
        roomData.scene.getObjectByName( 'phone' ),
        roomData.scene.getObjectByName( 'shoppingCart' ),
    ];
    const shadowReceivingMeshes = [
        roomData.scene.getObjectByName( 'backStickers' ),
        roomData.scene.getObjectByName( 'ballRed' ),
        roomData.scene.getObjectByName( 'booksLeft' ),
        roomData.scene.getObjectByName( 'booksRight' ),
        roomData.scene.getObjectByName( 'cassetteStorage' ),
        roomData.scene.getObjectByName( 'desk' ),
        roomData.scene.getObjectByName( 'drawingTablet' ),
        roomData.scene.getObjectByName( 'headphones' ),
        roomData.scene.getObjectByName( 'keyboard' ),
        roomData.scene.getObjectByName( 'miniBin' ),
        roomData.scene.getObjectByName( 'miniCrate' ),
        roomData.scene.getObjectByName( 'stars' ),
        roomData.scene.getObjectByName( 'topTrinkets' ),
        roomData.scene.getObjectByName( 'webcam' ),
    ];

    correctAlphas( roomData );
    enableShadows( shadowCastingMeshes, shadowReceivingMeshes );

    const light = new AmbientLight();
    light.position.set( 0, 5, 0 );
    roomData.scene.children.push( light );

    const lights = createLights();

    for ( const light of lights) {
        //roomData.scene.children.push( light );
    }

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

function enableShadows( shadowCastingMeshes, shadowReceivingMeshes ) {

    for ( const mesh of shadowCastingMeshes ) {
        mesh.castShadow = true;
    }

    for ( const mesh of shadowReceivingMeshes ) {
        mesh.receiveShadow = true;
    }
}

function createLights() {
    const hemiLight = new HemisphereLight( '#b2c5d6', '#1F2B57', 1.2 );

    const dirLightLeft = new DirectionalLight( '#54648A', 15 );
    const dirLightLeftHelp = new DirectionalLightHelper( dirLightLeft );
    dirLightLeft.position.set( -2.5, 5.5, 0.4 );
    dirLightLeft.rotation.z = Math.PI / 3;

    const dirLightRight = new DirectionalLight( '#a38e61', 4 );
    const dirLightRightHelp = new DirectionalLightHelper( dirLightRight );
    dirLightRight.position.set( 2.6, 4, 0.8 );
    dirLightRight.rotation.x = Math.PI / 2;
    dirLightRight.rotation.z = -Math.PI / 5;

    return [ hemiLight, dirLightLeft, dirLightLeftHelp, dirLightRight, dirLightRightHelp ];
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



export { setupRoom };