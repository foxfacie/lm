export const dynamic = "force-dynamic"

// Global event emitter for SSE
class EventEmitter {
  private clients = new Set<ReadableStreamDefaultController>()

  addClient(controller: ReadableStreamDefaultController) {
    this.clients.add(controller)
  }

  removeClient(controller: ReadableStreamDefaultController) {
    this.clients.delete(controller)
  }

  emit(event: string, data: any) {
    const message = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`

    this.clients.forEach((controller) => {
      try {
        controller.enqueue(new TextEncoder().encode(message))
      } catch (error) {
        // Client disconnected, remove from set
        this.clients.delete(controller)
      }
    })
  }
}

export const eventEmitter = new EventEmitter()

export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      // Add client to emitter
      eventEmitter.addClient(controller)

      // Send initial connection message
      const welcomeMessage = `event: connected\ndata: ${JSON.stringify({ message: "Connected to live updates" })}\n\n`
      controller.enqueue(new TextEncoder().encode(welcomeMessage))
    },
    cancel() {
      // Client disconnected
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Cache-Control",
    },
  })
}
