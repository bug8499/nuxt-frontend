// app/composables/useProducts.ts
export interface Product {
    id?: number
    name: string
    description?: string
    price: number
    stock: number
    created_at?: string
    updated_at?: string
}

export const useProducts = () => {
    const { get, post, put, del } = useApi()

    // 1. Read All (GET /api/products)
    const getAllProducts = async () => {
        return await get<Product[]>('/products')
    }

    // 2. Read One (GET /api/products/{id})
    const getProduct = async (id: number) => {
        return await get<Product>(`/products/${id}`)
    }

    // 3. Create (POST /api/products)
    const createProduct = async (productData: Omit<Product, 'id'>) => {
        return await post<Product>('/products', productData)
    }

    // 4. Update (PUT /api/products/{id})
    const updateProduct = async (id: number, productData: Partial<Product>) => {
        return await put<Product>(`/products/${id}`, productData)
    }

    // 5. Delete (DELETE /api/products/{id})
    const deleteProduct = async (id: number) => {
        return await del<null>(`/products/${id}`)
    }

    return {
        getAllProducts,
        getProduct,
        createProduct,
        updateProduct,
        deleteProduct
    }
}
