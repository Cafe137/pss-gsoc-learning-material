import { Bee, Topic } from '@ethersphere/bee-js'

runPssClient()

async function runPssClient() {
    const bee = new Bee('http://localhost:1633')
    const batchId = 'b547650c362afaa273ef57cd6de555a465dd47e9345f3b746931c8ef4a6fd19e'

    // The target overlay prefix is used to determine the neighborhood of nodes that will receive the message.
    const targetOverlayPrefix = 'bd6c'

    // Pick a consensual topic. This should be the same as the one used by the server.
    const topic = Topic.fromString('Learning Material')

    const message = 'Hello again, PSS!'

    console.log('Beginning to mine chunk for PSS message...', new Date())
    await bee.pssSend(batchId, topic, targetOverlayPrefix, message)
    console.log('Message sent!', new Date())
}
