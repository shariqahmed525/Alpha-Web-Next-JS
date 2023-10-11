export async function fetcher<T = unknown>(
  input: RequestInfo,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(input, init)

  if (response.ok) return response.json()

  throw new Error(response.statusText)
}

export async function poster<T>(url: string, { arg }: { arg: T }) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg),
  })

  let body

  try {
    body = await res.json()
  } catch (err) {
    body = undefined
  }


  if (!res.ok) {
    let error = body?.message

    if (!error) error = res.statusText

    throw new Error(error)
  }

  return body
}

export async function putter<T>(url: string, { arg }: { arg: T }) {
  const res = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg),
  })

  let body

  try {
    body = await res.json()
  } catch (err) {
    body = undefined
  }


  if (!res.ok) {
    let error = body?.message

    if (!error) error = res.statusText

    throw new Error(error)
  }

  return body
}
