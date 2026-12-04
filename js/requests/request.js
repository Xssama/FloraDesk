export async function request(path, options = {})
{
    const controller = new AbortController()
    const timeout = setTimeout(function() {
        controller.abort()
    }, 8000);
    try {
        const reponse = await fetch(path, {
            ...options, signal: controller.signal
        })
        if (!reponse.ok) {
            const error = new Error('Something is wrong!')
            error.type = 'http'
            error.status = reponse.status
            throw error
        }
        const reponseText = await reponse.text()
        if (reponseText == "") {
            return null
        }
        return JSON.parse(reponseText)
    } catch (error) {
        if (error.name == 'TypeError') {
            error.type = 'network'
            error.status = null
        }
        else if (error.name == 'SyntaxError') {
            error.type = 'parse'
            error.status = error.status
        }
        else if (error.name == 'AbortError')
        {
            error.type = 'timeout'
            error.status = null
        }
        throw error
    }
    finally
    {
        clearTimeout(timeout)
    }
    
}
