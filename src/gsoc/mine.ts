import { Bee, Identifier } from '@ethersphere/bee-js'

runGsocMining()

// We will need to mine a private key, which - when combined with a chosen identifier -
// will produce single owner chunks that are stored in the neighborhood of our node.

async function runGsocMining() {
    const bee = new Bee('http://localhost:1633')

    // Let's first get the overlay address of our node.
    const addresses = await bee.getNodeAddresses()
    console.log('Overlay address:', addresses.overlay.toHex())

    // Then we need to select an identifier.
    const identifier = Identifier.fromString('Learning Material')

    // Now we can start mining for a private key. This is a CPU intensive operation, so it may take some time.
    console.log('Beginning to mine for GSoC...', new Date())
    const privateKey = bee.gsocMine(addresses.overlay, identifier, 10)
    console.log('Finished mining for GSoC!', new Date())

    console.log('Private key:', privateKey.toHex())
}
