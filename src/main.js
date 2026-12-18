import { World } from './World/World';

async function main() {

    // get reference to main scene container element
    const container = document.querySelector( '#scene-container' );
    // get reference to CSS3D div
    const elementCSS = document.querySelector( '#test-container' );

    const smallContainer = document.querySelector( '#small-container' );

    // create instance of World app
    const world = new World( container, elementCSS );

    // complete async tasks
    await world.init( smallContainer );

    // render the scene
    world.start();
}

// call main with error handling
main().catch(( error ) => {
    console.error( error );
});

// npm run dev
// npm run dev