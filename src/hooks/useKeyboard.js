import { useEffect, useCallback } from 'react';

const useKeyboard = (shortcuts) => {
    const handleKeyPress = useCallback((event) => {
        shortcuts.forEach(({ key, ctrl, alt, shift, callback }) => {
            const ctrlMatch = ctrl ? event.ctrlKey : !event.ctrlKey;
            const altMatch = alt ? event.altKey : !event.altKey;
            const shiftMatch = shift ? event.shiftKey : !event.shiftKey;
            const keyMatch = event.key.toLowerCase() === key.toLowerCase();

            if (ctrlMatch && altMatch && shiftMatch && keyMatch) {
                event.preventDefault();
                callback();
            }
        });
    }, [shortcuts]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [handleKeyPress]);
};

export default useKeyboard;
