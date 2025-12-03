import Fastify from 'fastify'
import fastifyMetrics from 'fastify-metrics'

const app = Fastify({
  logger: true
})

// Register Prometheus metrics
app.register(fastifyMetrics, {
  endpoint: '/metrics'
})

app.get('/', async () => {
  return { status: 'ok', service: 'grafana-test' }
})

app.listen({ port: 3000, host: '0.0.0.0' })
  .then(() => console.log('grafana-test running on port 3000'))
  .catch(err => console.error(err))
