


// import { create } from 'zustand';
// import { persist, createJSONStorage } from 'zustand/middleware';
// import { storeConfig } from './site';

// export interface Option {
//   [key: string]: any[]
// }

// interface StoreState {
//   allOptions: any;
//   data: any[];
//   selectedId: string | number | null;

//   setAllOptions: (newOptions: Option) => void;
//   setData: (data: any[]) => void;
//   getById: (id: string | number) => any | undefined;
//   setSelectedId: (id: string | number | null) => void;
//   getSelectedItem: () => any | undefined;
// }

// const useStore = create<StoreState>()(
//   persist(
//     (set, get) => ({
//       allOptions: storeConfig.allOptions || {},
//       data: storeConfig.data || [],
//       selectedId: null,
//       setAllOptions: (newOptions: Option) => set({ allOptions: newOptions }),
//       setData: (data: any[]) => set({ data }),
//       getById: (id: string | number) =>
//         get().data.find((item: any) => {
//           const itemId = item?.id ?? item?._id;

//           console.log(itemId, "store73");
//           return itemId !== undefined && String(itemId) === String(id);
//         }),
//       setSelectedId: (id: string | number | null) => set({ selectedId: id }),
//       getSelectedItem: () => {
//         const id = get().selectedId;
//         console.log(id, "selectedId");
//         if (id === null || id === undefined) return undefined;
//         const item1 = get().data.find((item: any) => {
//           if (id === item.id) {
//             console.log(item.price);
//             return item
//           }
//         })
//         // console.log(get(), "get data");
//         console.log(item1, "selected item");
//         return item1
//       },
//     }),
//     {
//       name: 'all-options-storage',
//       storage: createJSONStorage(() => localStorage),
//     }
//   )
// );

// export default useStore;




import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { storeConfig } from './site';

export interface Option {
  [key: string]: any[]
}

interface StoreState {
  allOptions: any;
  data: any[];
  selectedId: string | number | null;

  cartItems: any[];

  setAllOptions: (newOptions: Option) => void;
  setData: (data: any[]) => void;

  getById: (id: string | number) => any | undefined;
  setSelectedId: (id: string | number | null) => void;
  getSelectedItem: () => any | undefined;

  addToCart: (id: string | number) => void;
  removeFromCart: (id: string | number) => void;
  clearCart: () => void;
}

const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      allOptions: storeConfig.allOptions || {},
      data: storeConfig.data || [],
      selectedId: null,

      cartItems: [], 
      setAllOptions: (newOptions: Option) => set({ allOptions: newOptions }),
      setData: (data: any[]) => set({ data }),

      getById: (id: string | number) =>
        get().data.find((item: any) => {
          const itemId = item?.id ?? item?._id;
          return itemId !== undefined && String(itemId) === String(id);
        }),

      setSelectedId: (id: string | number | null) => set({ selectedId: id }),

      getSelectedItem: () => {
        const id = get().selectedId;
        if (id === null || id === undefined) return undefined;
        return get().data.find((item: any) => String(item.id) === String(id));
      },


      addToCart: (id) => {
        const item = get().getById(id);
        if (!item) return;
        const itemExists = get().cartItems.some((cart: any) => {
          const cartId = cart?.id ?? cart?._id;
          return String(cartId) === String(id);
        });

        if (!itemExists) {
          set({ cartItems: [...get().cartItems, item] });
        }
      },
      removeFromCart: (id) => {
        set({
          cartItems: get().cartItems.filter((cart: any) => {
            const cartId = cart?.id ?? cart?._id;
            return String(cartId) !== String(id);
          }),
        });
      },
      clearCart: () => set({ cartItems: [] }),
    }),

    {
      name: 'all-options-storage', 
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useStore;
