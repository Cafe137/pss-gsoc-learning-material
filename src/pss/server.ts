import { Bee, Topic } from '@ethersphere/bee-js'

runPssServer()

async function runPssServer() {
    const bee = new Bee('http://localhost:1633')

    const addresses = await bee.getNodeAddresses()
    console.log('Overlay address:', addresses.overlay.toHex())

    // We need to select a topic first. Analogous to a "channel".
    // It needs to be 32 bytes, so we can use a hash of a string.
    const topic = Topic.fromString('Learning Material')

    // Then we subscribe to events using a WebSocket endpoint.
    bee.pssSubscribe(topic, {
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

    // The client needs to send chunks to our neighborhood using `bee.pssSend`.
    // They must use the same topic that we are listening to.
}
