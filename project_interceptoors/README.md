1. Auth
- login
- register

2. Main (Protected)
- Home
- shop
- cart

use react-toastify

isActive = key that tells if isActive is true or false, current tab open or not


from every component the data goes to axiosInstance and only axiosInstance sends the data to the backend API, particular components doesnt connects the data with backend, it only connects with axios instance and axios connects the data.

middleware = done in the request between frontend and backend, these are called as Interceptors

• Middleware: Functions that run on the backend (server) after a request is received, but before it reaches the final route handler. It is used to validate data, check authentication, log requests, or handle errors on the server side.

• Interceptor: Functions that run on the frontend (client) right before a request leaves the browser/app, or right after a response arrives back. It is used to automatically attach headers (like auth tokens) to outgoing requests or catch global errors on incoming responses.

Interceptors intercept traffic on the frontend (before sending / after receiving), while Middleware processes traffic on the backend (between receiving a request and sending a response).