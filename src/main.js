import { World } from './World/World';

async function main() {

    // get reference to main scene container element
    const container = document.querySelector( '#scene-container' );

    // create instance of World app
    const world = new World( container );

    // complete async tasks
    await world.init( document );

    // render the scene
    world.start();
}

// call main with error handling
main().catch(( error ) => {
    console.error( error );
});

// npm run dev
// npm run dev