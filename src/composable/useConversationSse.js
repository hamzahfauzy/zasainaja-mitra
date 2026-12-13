
import { ref } from 'vue';

export function useConversationSse({
    url,
    getToken,
    after = 0,
    onMessage,
    onEvent,
}) {
    const connected = ref(false);
    const connecting = ref(false);
    const lastEventId = ref(Number(after) || 0);
    const error = ref(null);

    let controller = null;
    let running = false;

    const sleep = (ms) => {
        return new Promise(resolve => setTimeout(resolve, ms));
    };

    function parseFrame(frame) {
        let event = 'message';
        let id = null;
        const data = [];

        const lines = frame.split('\n');

        for (const line of lines) {
            if (!line || line.startsWith(':')) {
                continue;
            }

            const separator = line.indexOf(':');

            const field = separator === -1
                ? line
                : line.slice(0, separator);

            let value = separator === -1
                ? ''
                : line.slice(separator + 1);

            if (value.startsWith(' ')) {
                value = value.slice(1);
            }

            if (field === 'event') {
                event = value;
            } else if (field === 'id') {
                if (!value.includes('\0')) {
                    id = value;
                }
            } else if (field === 'data') {
                data.push(value);
            }
        }

        if (data.length === 0) {
            return null;
        }

        return {
            event,
            id,
            data: data.join('\n'),
        };
    }

    function dispatchFrame(frame) {
        const parsed = parseFrame(frame);

        if (!parsed) return;

        if (parsed.id !== null && parsed.id !== '') {
            const id = Number(parsed.id);

            if (Number.isSafeInteger(id) && id >= 0) {
                lastEventId.value = id;
            }
        }

        let payload = parsed.data;

        try {
            payload = JSON.parse(parsed.data);
        } catch {
            // Biarkan sebagai string jika bukan JSON
        }

        const eventData = {
            event: parsed.event,
            id: parsed.id,
            data: payload,
        };

        onEvent?.(eventData);

        if (parsed.event === 'message.created') {
            onMessage?.(payload, eventData);
        }
    }

    async function connect() {
        let retryDelay = 2000;

        while (running) {
            controller = new AbortController();

            try {
                connecting.value = true;
                connected.value = false;
                error.value = null;

                const token = await getToken();

                if (!token) {
                    throw new Error('Token autentikasi tidak tersedia.');
                }

                const streamUrl = new URL(url);

                streamUrl.searchParams.set(
                    'after',
                    String(lastEventId.value)
                );

                const response = await fetch(streamUrl, {
                    method: 'GET',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: 'text/event-stream',
                    },
                    signal: controller.signal,
                });

                if (!response.ok) {
                    if (
                        response.status === 401 ||
                        response.status === 403
                    ) {
                        throw new Error(
                            `Autentikasi gagal (${response.status}).`
                        );
                    }

                    throw new Error(
                        `SSE HTTP error: ${response.status}`
                    );
                }

                if (!response.body) {
                    throw new Error('ReadableStream tidak tersedia.');
                }

                connected.value = true;
                connecting.value = false;
                retryDelay = 2000;

                const reader = response.body.getReader();
                const decoder = new TextDecoder();

                let buffer = '';

                while (running) {
                    const { value, done } = await reader.read();

                    if (done) break;

                    buffer += decoder.decode(value, {
                        stream: true,
                    });

                    // Normalisasi line ending SSE
                    buffer = buffer.replace(/\r\n/g, '\n');

                    let boundary;

                    while ((boundary = buffer.indexOf('\n\n')) !== -1) {
                        const frame = buffer.slice(0, boundary);

                        buffer = buffer.slice(boundary + 2);

                        dispatchFrame(frame);
                    }
                }

                reader.releaseLock();

                if (running) {
                    throw new Error('Koneksi SSE terputus.');
                }

            } catch (e) {
                if (!running || e.name === 'AbortError') {
                    break;
                }

                error.value = e.message;
                connected.value = false;
                connecting.value = false;

                // Jangan retry otomatis untuk masalah autentikasi
                if (
                    e.message.includes('401') ||
                    e.message.includes('403') ||
                    e.message.includes('Token autentikasi')
                ) {
                    running = false;
                    break;
                }

                await sleep(retryDelay);

                retryDelay = Math.min(retryDelay * 2, 15000);

            } finally {
                connected.value = false;
                connecting.value = false;
            }
        }
    }

    function start() {
        if (running) return;

        running = true;
        connect();
    }

    function stop() {
        running = false;

        controller?.abort();

        connected.value = false;
        connecting.value = false;
    }

    return {
        connected,
        connecting,
        lastEventId,
        error,
        start,
        stop,
    };
}
