import { useEffect } from 'react';

export const useNuiEvent = (action, handler) => {
    useEffect(() => {
        const eventListener = (event) => {
            if (event.data.action === action) {
                handler(event.data);
            }
        };

        window.addEventListener('message', eventListener);
        return () => window.removeEventListener('message', eventListener);
    }, [action, handler]);
};
