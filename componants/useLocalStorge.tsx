
const useLocalStorage = (key: string) => {

    const isBrowser = typeof window !== 'undefined';

    const getItems = () => {
        if (!isBrowser) return [];
        try {
            return JSON.parse(localStorage.getItem(key) as string) || [];
        } catch (error) {
            console.log(error);
            return [];
        }
    };

    const setItem = (value: { id: number; title: string; body: string }) => {
        if (!isBrowser) return;
        try {
            const items = getItems();
            localStorage.setItem(key, JSON.stringify([...items, value]));
        } catch (error) {
            console.log(error);
        }
    };

    const deleteItem = (id: number) => {
        if (!isBrowser) return;
        const updatedItems = getItems().filter((value: { id: number; }) => value.id !== id);
        localStorage.setItem(key, JSON.stringify(updatedItems));
    };

    const getCartItemsNumber = () => {
        return getItems().length;
    };

    return { getItems, setItem, deleteItem, getCartItemsNumber };
};

export default useLocalStorage;
