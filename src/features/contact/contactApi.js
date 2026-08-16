import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Get a free access key instantly at https://web3forms.com/ (just enter your
// email — no domain verification wait) and set it in a local .env file:
// VITE_WEB3FORMS_ACCESS_KEY=your-key-here
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

const MIN_SUBMIT_SECONDS = 3

export const contactApi = createApi({
  reducerPath: 'contactApi',
  baseQuery: fetchBaseQuery({ baseUrl: WEB3FORMS_ENDPOINT }),
  endpoints: (builder) => ({
    sendMessage: builder.mutation({
      queryFn: async ({ name, email, message, botcheck, startedAt }, _api, _extraOptions, baseQuery) => {
        // Honeypot: bots tend to fill every field they find, humans never see this one.
        if (botcheck) {
          return { error: { status: 400, data: 'Rejected' } }
        }
        // Timing trap: a human can't read the form and write a message this fast.
        if (Date.now() - startedAt < MIN_SUBMIT_SECONDS * 1000) {
          return { error: { status: 400, data: 'Submitted too fast' } }
        }

        if (!WEB3FORMS_ACCESS_KEY) {
          // No delivery key configured yet — simulate a successful round trip
          // so the form UI can be built and tested end to end.
          await new Promise((resolve) => setTimeout(resolve, 600))
          return { data: { ok: true, simulated: true } }
        }

        const result = await baseQuery({
          url: '',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: {
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `New portfolio message from ${name}`,
            from_name: 'Portfolio contact form',
            name,
            email,
            message,
            botcheck,
          },
        })

        if (result.error) return { error: result.error }
        if (result.data?.success === false) {
          return { error: { status: 400, data: result.data.message || 'Delivery failed' } }
        }
        return { data: { ok: true, simulated: false } }
      },
    }),
  }),
})

export const { useSendMessageMutation } = contactApi
