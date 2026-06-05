/**
 * Wrapper for fetch API to send data back to Lua.
 */
export async function fetchNui(eventName, data = {}) {
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(data),
    };

    // Replace mx-hud with your resource name if different
    const resourceName = window.GetParentResourceName ? window.GetParentResourceName() : 'mx-hud';

    try {
        const resp = await fetch(`https://${resourceName}/${eventName}`, options);
        return await resp.json();
    } catch (e) {
        console.log(`Failed to fetchNui: ${eventName}`);
        return null;
    }
}
