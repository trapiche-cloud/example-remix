import { json } from '@remix-run/node'
import { useLoaderData, useFetcher } from '@remix-run/react'

let counter = 0

export async function loader() {
  return json({ count: counter })
}

export async function action({ request }) {
  const form = await request.formData()
  const intent = form.get('intent')
  if (intent === 'increment') counter++
  else if (intent === 'decrement') counter--
  return json({ count: counter })
}

export default function Index() {
  const { count } = useLoaderData()
  const fetcher = useFetcher()

  const current = fetcher.data?.count ?? count

  return (
    <div style={styles.container}>
      <h1 style={styles.label}>Remix on Trapiche</h1>
      <div style={styles.count}>{current}</div>
      <div style={styles.buttons}>
        <fetcher.Form method="post">
          <button name="intent" value="decrement" style={styles.dec}>−</button>
        </fetcher.Form>
        <fetcher.Form method="post">
          <button name="intent" value="increment" style={styles.inc}>+</button>
        </fetcher.Form>
      </div>
      <span style={styles.badge}>server-side counter</span>
    </div>
  )
}

const styles = {
  container: {
    fontFamily: 'system-ui, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: '#0f0f0f',
    color: '#fff',
    gap: '2rem',
  },
  label: { fontSize: '1.25rem', opacity: 0.5, letterSpacing: '0.05em', textTransform: 'uppercase' },
  count: { fontSize: '6rem', fontWeight: 700, lineHeight: 1 },
  buttons: { display: 'flex', gap: '1rem' },
  dec: { padding: '0.75rem 2rem', fontSize: '1.25rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, background: '#333', color: '#fff' },
  inc: { padding: '0.75rem 2rem', fontSize: '1.25rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, background: '#6366f1', color: '#fff' },
  badge: { fontSize: '0.75rem', opacity: 0.35 },
}
