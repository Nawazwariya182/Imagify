if (!process.env.HF_TOKEN && process.env.NODE_ENV !== 'production') {
    try {
        const dotenv = require('dotenv')
        const path = require('path')
        dotenv.config({ path: path.resolve(process.cwd(), '.env') })
        //console.log('Loaded .env for API route')
    } catch (e) {
        //console.error('Failed to load .env for API route:', e)
    }
}

export async function GET() {
    return new Response(JSON.stringify({ status: 'ok' }), { status: 200 })
}

export async function POST(request) {
    const data = await request.json();
    //console.log('HF_TOKEN in API route:', process.env.HF_TOKEN);
    async function query(data) {
        const model = data?.aiModelName || 'black-forest-labs/FLUX.1-dev'
        const inputs = typeof data.inputs === 'string' ? data.inputs : (data.inputs?.prompt || data.prompt || '')
        const parameters = data.parameters || {}

        try {
            const { InferenceClient } = require('@huggingface/inference')
            const client = new InferenceClient(process.env.HF_TOKEN)

            const res = await client.textToImage({
                provider: 'hf-inference',
                model,
                inputs,
                parameters,
            })

            let arrayBuffer
            if (res instanceof ArrayBuffer) {
                arrayBuffer = res
            } else if (res?.arrayBuffer) {
                arrayBuffer = await res.arrayBuffer()
            } else if (res instanceof Uint8Array) {
                arrayBuffer = res.buffer
            } else if (Buffer.isBuffer(res)) {
                arrayBuffer = res.buffer
            } else {
                try {
                    const text = typeof res === 'string' ? res : JSON.stringify(res)
                    return { error: text }
                } catch (e) {
                    return { error: 'Unknown response shape from inference client' }
                }
            }

            const buffer = Buffer.from(arrayBuffer)
            const base64 = buffer.toString('base64')
            const mime = 'image/png'
            return { image: `data:${mime};base64,${base64}` }
        } catch (err) {
            //console.error('Inference client error:', err?.message || err)
            try {
                const body = err?.response?.data || err?.response?.body || err?.toString()
                return { error: body || (err && err.message) || 'Inference error' }
            } catch (e) {
                return { error: 'Inference error' }
            }
        }
    }

    try {
        if (!data?.aiModelName) {
            return new Response(JSON.stringify({ error: 'Missing aiModelName' }), { status: 400 })
        }
        const prompt = ((data?.inputPrompt || '') + ' ' + (data?.defaultPrompt || '')).trim()
        if (!prompt) {
            return new Response(JSON.stringify({ error: 'Missing prompt' }), { status: 400 })
        }

        if (!process.env.HF_TOKEN) {
            //console.error('HF_TOKEN is not defined in environment')
            return new Response(JSON.stringify({ error: 'Server misconfiguration: missing HF_TOKEN' }), { status: 500 })
        }

        const result = await query({ inputs: { prompt } });
        if (result.error) {
            return new Response(JSON.stringify({ error: result.error }), { status: 400 });
        }
        return new Response(JSON.stringify({ image: result.image }), { status: 200 });
    } catch (error) {
        //console.error("Error querying AI model:", error);
        return new Response(JSON.stringify({ error: "Failed to generate image" }), { status: 500 });
    }
}