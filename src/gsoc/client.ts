import { Bee, Identifier } from '@ethersphere/bee-js'

runGsocClient()

async function runGsocClient() {
    const bee = new Bee('http://localhost:1633')
    const batchId = 'b547650c362afaa273ef57cd6de555a465dd47e9345f3b746931c8ef4a6fd19e'

    // Use the private key that we mined in the mining step.
    const privateKey = '0000000000000000000000000000000000000000000000000000000000000bd1'

    // Pick a consensual identifier. This should be the same as the one used by the server and the miner.
    const identifier = Identifier.fromString('Learning Material')

    const message = 'Hello, GSoC! This is a message from the client.'

    await bee.gsocSend(batchId, privateKey, identifier, message)
}
