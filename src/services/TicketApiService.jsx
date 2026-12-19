const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getTickets = async () => {
    const response = await fetch(`${API_BASE_URL}/tickets`);
    if(!response.ok) {
        throw new Error('Failed to fetch tickets');
    }
    return response.json();
}

export const getSupporters = async () => {
    const response = await fetch(`${API_BASE_URL}/supporters`);
    if(!response.ok) {
        throw new Error('Failed to fetch supporters');
    }
    return response.json();
}

