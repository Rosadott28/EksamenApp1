// Felles hjelpefunksjoner
//---------------------------------------
export async function sendRequest(url, cfg) {
  cfg = cfg || {}; //if no cfg, create one
  cfg.signal = AbortSignal.timeout(5000); 

  try {
    const response = await fetch(url, cfg);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.msg);
    }

    return Promise.resolve(data); 
  } catch (error) {
    return Promise.reject(error); 
  }
}

//---------------------------------------
export function createBasicAuthString(username, password) {
  let combinedStr = username + ":" + password;
  let b64Str = btoa(combinedStr);
  return "basic " + b64Str; 
}

//---------------------------------------
export function getUserAuthConfig() {
  const token = sessionStorage.getItem("userToken");

  const cfg = {
    method: "GET",
    headers: {},
  };

  if (token) {
    cfg.headers.Authorization = token;
  }

  return cfg;
}
