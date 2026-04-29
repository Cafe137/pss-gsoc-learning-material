import { Bee, Identifier, PrivateKey } from '@ethersphere/bee-js'

runGsocServer()

async function runGsocServer() {
    const bee = new Bee('http://localhost:1633')

    // Use the same identifier as the miner and the client.
    const identifier = Identifier.fromString('Learning Material')

    // Use the same private key that we mined in the mining step.
    const privateKey = new PrivateKey('0000000000000000000000000000000000000000000000000000000000000bd1')

    // Then we subscribe to events using a WebSocket endpoint.
    // We need to provide the address of the private key and the identifier.
    //
    // This is related to the address generation of single owner chunks,
    // which is based on the combination of the Ethereum address and an identifier.
    bee.gsocSubscribe(privateKey.publicKey().address(), identifier, {
        onMessage: message => {
            console.log('Received message:', message.toUtf8())
        },
        onError: error => {
            console.error('Error:', error)
        },
        onClose: () => {
            console.log('WebSocket closed')
        }
    })

    // The client needs to send chunks to our neighborhood using `bee.gsocSend`.
}
