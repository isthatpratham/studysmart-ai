// API base configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

export const api = {
    get: async (endpoint) => {
        // Placeholder for GET requests
        console.log(`GET ${API_BASE_URL}${endpoint}`)
    },

    post: async (endpoint, data) => {
        // Placeholder for POST requests
        console.log(`POST ${API_BASE_URL}${endpoint}`, data)
    },

    put: async (endpoint, data) => {
        // Placeholder for PUT requests
        console.log(`PUT ${API_BASE_URL}${endpoint}`, data)
    },

    delete: async (endpoint) => {
        // Placeholder for DELETE requests
        console.log(`DELETE ${API_BASE_URL}${endpoint}`)
    },
}
