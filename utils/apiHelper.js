/**
 * Generic API GET request helper
 * @param {import('@playwright/test').APIRequestContext} request 
 * @param {string} url 
 * @param {object} headers 
 */
export async function getRequest(request, url, headers = {}) {
    const response = await request.get(url, { headers });
    return response;
}

/**
 * Generic API POST request helper
 * @param {import('@playwright/test').APIRequestContext} request 
 * @param {string} url 
 * @param {object} data 
 * @param {object} headers 
 */
export async function postRequest(request, url, data, headers = {}) {
    const response = await request.post(url, { data, headers });
    return response;
}
